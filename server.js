"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const authHandler = require("./api/auth");
const dataHandler = require("./api/data");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || "127.0.0.1";
const STATIC_FILES = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]]
]);

function loadLocalEnvironment() {
  const file = path.join(ROOT, ".env.local");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const separator = trimmed.indexOf("=");
    if (separator <= 0) continue;
    const name = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    if (name && process.env[name] == null) process.env[name] = value;
  }
}

function send(res, status, message) {
  if (res.headersSent) return res.end();
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(message);
}

async function handle(req, res) {
  const url = new URL(req.url || "/", "http://localhost");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

  if (url.pathname === "/api/auth") {
    await authHandler(req, res);
    return;
  }
  if (url.pathname === "/api/data") {
    await dataHandler(req, res);
    return;
  }
  if (url.pathname.startsWith("/api/")) {
    send(res, 404, "Nie znaleziono endpointu.");
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Ta metoda nie jest dostępna.");
    return;
  }
  const entry = STATIC_FILES.get(url.pathname);
  if (!entry) {
    send(res, 404, "Nie znaleziono strony.");
    return;
  }
  const file = path.join(ROOT, entry[0]);
  const content = fs.readFileSync(file);
  res.statusCode = 200;
  res.setHeader("Content-Type", entry[1]);
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Content-Length", content.length);
  res.end(req.method === "HEAD" ? undefined : content);
}

loadLocalEnvironment();
const server = http.createServer(function (req, res) {
  handle(req, res).catch(function () { send(res, 500, "Wystąpił błąd serwera."); });
});

server.listen(PORT, HOST, function () {
  console.info("PROJECT 30 | TRADER OS działa lokalnie pod http://" + HOST + ":" + PORT);
  console.info("Baza lokalna: data/trader-os.sqlite (jeśli nie ustawiono TURSO_DATABASE_URL).");
});
