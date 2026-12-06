"use strict";

const { createHash, createHmac, timingSafeEqual } = require("node:crypto");

const COOKIE_NAME = "project30_session";
const SESSION_LIFETIME_MS = 8 * 60 * 60 * 1000;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(res, status, value, extraHeaders) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  Object.entries(extraHeaders || {}).forEach(function (entry) { res.setHeader(entry[0], entry[1]); });
  res.end(JSON.stringify(value));
}

async function readJsonBody(req, maxBytes) {
  if (req.body !== undefined) {
    const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    if (Buffer.byteLength(body || "", "utf8") > maxBytes) throw new HttpError(413, "Żądanie jest za duże.");
    try { return typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body; }
    catch (error) { throw new HttpError(400, "Nieprawidłowy format danych."); }
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    length += buffer.length;
    if (length > maxBytes) throw new HttpError(413, "Żądanie jest za duże.");
    chunks.push(buffer);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); }
  catch (error) { throw new HttpError(400, "Nieprawidłowy format danych."); }
}

function base32SecretBytes() {
  const encoded = String(process.env.ADMIN_TOTP_SECRET || "").trim().toUpperCase();
  if (!/^(?:[A-Z2-7]{8}){4,8}$/.test(encoded)) return null;
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const decoded = [];
  let accumulator = 0;
  let bits = 0;
  for (const character of encoded) {
    accumulator = (accumulator << 5) | alphabet.indexOf(character);
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      decoded.push((accumulator >> bits) & 0xff);
      accumulator &= (1 << bits) - 1;
    }
  }
  if (bits !== 0 || decoded.length < 20) return null;
  return Buffer.from(decoded);
}

function configurationReady() {
  const username = String(process.env.ADMIN_USERNAME || "").trim();
  const password = String(process.env.ADMIN_PASSWORD || "");
  const secret = String(process.env.SESSION_SECRET || "");
  return Boolean(
    username.length >= 3 && !/REPLACE_WITH|CHANGE_ME/i.test(username) &&
    password.length >= 10 && !/REPLACE_WITH|CHANGE_ME/i.test(password) &&
    secret.length >= 32 && !/REPLACE_WITH|CHANGE_ME/i.test(secret) &&
    base32SecretBytes()
  );
}

function constantTimeTextEqual(actual, expected) {
  const actualHash = createHash("sha256").update(String(actual)).digest();
  const expectedHash = createHash("sha256").update(String(expected)).digest();
  return timingSafeEqual(actualHash, expectedHash);
}

function verifyTotp(value) {
  const secret = base32SecretBytes();
  if (!secret || typeof value !== "string" || !/^\d{6}$/.test(value)) return false;
  const supplied = Buffer.from(value, "ascii");
  const counter = Math.floor(Date.now() / 30_000);
  let matches = false;
  for (const offset of [-1, 0, 1]) {
    const counterBuffer = Buffer.alloc(8);
    counterBuffer.writeBigUInt64BE(BigInt(counter + offset));
    const digest = createHmac("sha1", secret).update(counterBuffer).digest();
    const truncationOffset = digest[digest.length - 1] & 0x0f;
    const binary = ((digest[truncationOffset] & 0x7f) << 24) |
      ((digest[truncationOffset + 1] & 0xff) << 16) |
      ((digest[truncationOffset + 2] & 0xff) << 8) |
      (digest[truncationOffset + 3] & 0xff);
    const expected = Buffer.from(String(binary % 1_000_000).padStart(6, "0"), "ascii");
    matches = timingSafeEqual(supplied, expected) || matches;
  }
  return matches;
}

function secureRequest(req) {
  const protocol = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  if (protocol === "https") return true;
  if (process.env.NODE_ENV === "production") return false;
  const host = String(req.headers.host || "").split(":")[0].toLowerCase();
  return host === "localhost" || host === "127.0.0.1";
}

function assertSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return;
  const forwardedHost = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  const forwardedProtocol = String(req.headers["x-forwarded-proto"] || "http").split(",")[0].trim().toLowerCase();
  let originUrl;
  try { originUrl = new URL(origin); } catch (error) { throw new HttpError(403, "Nieprawidłowe źródło żądania."); }
  if (originUrl.host.toLowerCase() !== forwardedHost || originUrl.protocol !== forwardedProtocol + ":") {
    throw new HttpError(403, "Żądanie spoza tej strony zostało odrzucone.");
  }
}

function hmac(value) {
  return createHmac("sha256", process.env.SESSION_SECRET || "").update(value).digest("base64url");
}

function createSessionToken(username) {
  const payload = Buffer.from(JSON.stringify({ username: username, expiresAt: Date.now() + SESSION_LIFETIME_MS })).toString("base64url");
  return payload + "." + hmac(payload);
}

function readCookie(req) {
  for (const part of String(req.headers.cookie || "").split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0 || part.slice(0, separator).trim() !== COOKIE_NAME) continue;
    try { return decodeURIComponent(part.slice(separator + 1).trim()); } catch (error) { return ""; }
  }
  return "";
}

function getSession(req) {
  const token = readCookie(req);
  const pieces = token.split(".");
  if (pieces.length !== 2 || !pieces[0] || !pieces[1]) return null;
  if (!constantTimeTextEqual(pieces[1], hmac(pieces[0]))) return null;
  try {
    const session = JSON.parse(Buffer.from(pieces[0], "base64url").toString("utf8"));
    if (typeof session.username !== "string" || session.username !== process.env.ADMIN_USERNAME || Number(session.expiresAt) <= Date.now()) return null;
    return session;
  } catch (error) { return null; }
}

function sessionCookie(token, maxAge) {
  const secure = process.env.NODE_ENV === "production" || ["preview", "production"].includes(process.env.VERCEL_ENV) ? "; Secure" : "";
  return COOKIE_NAME + "=" + encodeURIComponent(token || "") + "; Path=/api; HttpOnly; SameSite=Strict; Max-Age=" + maxAge + secure;
}

module.exports = {
  COOKIE_NAME,
  SESSION_LIFETIME_MS,
  HttpError,
  sendJson,
  readJsonBody,
  configurationReady,
  constantTimeTextEqual,
  verifyTotp,
  secureRequest,
  assertSameOrigin,
  createSessionToken,
  getSession,
  sessionCookie
};
