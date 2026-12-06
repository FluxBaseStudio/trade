"use strict";

const { createHmac } = require("node:crypto");
const { getDatabase } = require("../lib/database");
const {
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
} = require("../lib/auth");

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 8;

function clientKey(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const ip = forwarded || String(req.socket && req.socket.remoteAddress || "unknown");
  return createHmac("sha256", process.env.SESSION_SECRET || "").update(ip).digest("hex");
}

async function getAttempt(db, key) {
  const result = await db.execute({ sql: "SELECT attempts, window_started_at, blocked_until FROM login_attempts WHERE key_hash = ?", args: [key] });
  return result.rows[0] || null;
}

async function isRateLimited(db, key) {
  const row = await getAttempt(db, key);
  if (!row) return false;
  const now = Date.now();
  return Number(row.blocked_until) > now || (
    now - Number(row.window_started_at) < LOGIN_WINDOW_MS && Number(row.attempts) >= LOGIN_MAX_ATTEMPTS
  );
}

async function recordFailedAttempt(db, key) {
  const now = Date.now();
  const row = await getAttempt(db, key);
  const expired = !row || now - Number(row.window_started_at) >= LOGIN_WINDOW_MS;
  const attempts = expired ? 1 : Number(row.attempts) + 1;
  const startedAt = expired ? now : Number(row.window_started_at);
  const blockedUntil = attempts >= LOGIN_MAX_ATTEMPTS ? now + LOGIN_WINDOW_MS : 0;
  await db.execute({
    sql: `INSERT INTO login_attempts (key_hash, attempts, window_started_at, blocked_until)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(key_hash) DO UPDATE SET attempts = excluded.attempts,
        window_started_at = excluded.window_started_at, blocked_until = excluded.blocked_until`,
    args: [key, attempts, startedAt, blockedUntil]
  });
}

async function clearAttempts(db, key) {
  await db.execute({ sql: "DELETE FROM login_attempts WHERE key_hash = ?", args: [key] });
}

module.exports = async function handler(req, res) {
  try {
    if (req.method === "GET") {
      if (!configurationReady()) throw new HttpError(503, "Uzupełnij dane logowania, sekret sesji i kod MFA w ustawieniach wdrożenia.");
      await getDatabase();
      const session = getSession(req);
      sendJson(res, 200, { configured: true, authenticated: Boolean(session), username: session ? session.username : "" });
      return;
    }

    if (req.method === "POST") {
      assertSameOrigin(req);
      if (!secureRequest(req)) throw new HttpError(503, "Logowanie wymaga bezpiecznego połączenia HTTPS.");
      if (!configurationReady()) throw new HttpError(503, "Uzupełnij dane logowania, sekret sesji i kod MFA w ustawieniach wdrożenia.");
      const body = await readJsonBody(req, 4096);
      const db = await getDatabase();
      const key = clientKey(req);
      if (await isRateLimited(db, key)) throw new HttpError(429, "Za dużo prób logowania. Odczekaj 15 minut.");
      const username = typeof body?.username === "string" ? body.username : "";
      const password = typeof body?.password === "string" ? body.password : "";
      const otp = typeof body?.otp === "string" ? body.otp : "";
      const valid = constantTimeTextEqual(username, process.env.ADMIN_USERNAME || "") &&
        constantTimeTextEqual(password, process.env.ADMIN_PASSWORD || "") && verifyTotp(otp);
      if (!valid) {
        await recordFailedAttempt(db, key);
        throw new HttpError(401, "Nieprawidłowy login, hasło lub kod MFA.");
      }
      await clearAttempts(db, key);
      res.setHeader("Set-Cookie", sessionCookie(createSessionToken(process.env.ADMIN_USERNAME), Math.floor(SESSION_LIFETIME_MS / 1000)));
      sendJson(res, 200, { authenticated: true });
      return;
    }

    if (req.method === "DELETE") {
      assertSameOrigin(req);
      res.setHeader("Set-Cookie", sessionCookie("", 0));
      sendJson(res, 200, { authenticated: false });
      return;
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    throw new HttpError(405, "Ta metoda nie jest dostępna.");
  } catch (error) {
    const status = Number(error && error.status) || (String(error.message || "").includes("configured") ? 503 : 500);
    const message = status === 500 ? "Nie udało się połączyć z bazą. Sprawdź konfigurację SQLite/Turso." : error.message;
    sendJson(res, status, { error: message });
  }
};
