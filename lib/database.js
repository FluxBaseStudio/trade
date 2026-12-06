"use strict";

const path = require("node:path");
const fs = require("node:fs");

let clientPromise = null;

const SCHEMA = `
  PRAGMA foreign_keys = ON;
  PRAGMA journal_mode = DELETE;
  PRAGMA synchronous = FULL;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS records (
    collection TEXT NOT NULL,
    record_id TEXT NOT NULL,
    payload TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT '',
    position INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (collection, record_id)
  );
  CREATE INDEX IF NOT EXISTS records_by_collection_date ON records (collection, created_at);
  CREATE TABLE IF NOT EXISTS login_attempts (
    key_hash TEXT PRIMARY KEY,
    attempts INTEGER NOT NULL DEFAULT 0,
    window_started_at INTEGER NOT NULL DEFAULT 0,
    blocked_until INTEGER NOT NULL DEFAULT 0
  );
`;

function localClient(databasePath) {
  const { DatabaseSync } = require("node:sqlite");
  const directory = path.dirname(databasePath);
  fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
  fs.chmodSync(directory, 0o700);
  const database = new DatabaseSync(databasePath);
  database.exec(SCHEMA);
  fs.chmodSync(databasePath, 0o600);

  function run(statement) {
    const sql = typeof statement === "string" ? statement : statement.sql;
    const args = typeof statement === "string" ? [] : statement.args || [];
    const prepared = database.prepare(sql);
    if (/^\s*(?:SELECT|PRAGMA|WITH)\b/i.test(sql)) return { rows: prepared.all(...args) };
    const result = prepared.run(...args);
    return { rows: [], rowsAffected: Number(result.changes || 0) };
  }

  return {
    execute: async function (statement) { return run(statement); },
    batch: async function (statements) {
      database.exec("BEGIN IMMEDIATE");
      try {
        const results = statements.map(run);
        database.exec("COMMIT");
        return results;
      } catch (error) {
        database.exec("ROLLBACK");
        throw error;
      } finally {
        fs.chmodSync(databasePath, 0o600);
      }
    },
    close: function () { database.close(); }
  };
}

async function getDatabase() {
  if (!clientPromise) {
    clientPromise = (async function () {
      let url = process.env.TURSO_DATABASE_URL || "";
      let authToken = process.env.TURSO_AUTH_TOKEN || "";
      const vercelHosted = process.env.VERCEL === "1" || ["preview", "production"].includes(process.env.VERCEL_ENV);
      if ((!url || url.startsWith("file:")) && process.env.NODE_ENV !== "production" && !vercelHosted) {
        const localPath = url.startsWith("file:") ? url.slice("file:".length) : path.join(process.env.TRADER_OS_DATA_DIR || path.join(process.cwd(), "data"), "trader-os.sqlite");
        return localClient(path.resolve(localPath));
      }
      if (url.startsWith("file:") && vercelHosted) throw new Error("A Vercel deployment needs a persistent remote SQLite URL.");
      if (!url) throw new Error("SQLite database is not configured.");
      if (/^(?:libsql|https?):/.test(url) && !authToken) throw new Error("Turso authentication is not configured.");

      const { createClient } = await import("@libsql/client");
      const client = createClient({ url: url, authToken: authToken || undefined });
      await client.batch([
        `CREATE TABLE IF NOT EXISTS records (
          collection TEXT NOT NULL,
          record_id TEXT NOT NULL,
          payload TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT '',
          updated_at TEXT NOT NULL DEFAULT '',
          position INTEGER NOT NULL DEFAULT 0,
          PRIMARY KEY (collection, record_id)
        )`,
        "CREATE INDEX IF NOT EXISTS records_by_collection_date ON records (collection, created_at)",
        `CREATE TABLE IF NOT EXISTS login_attempts (
          key_hash TEXT PRIMARY KEY,
          attempts INTEGER NOT NULL DEFAULT 0,
          window_started_at INTEGER NOT NULL DEFAULT 0,
          blocked_until INTEGER NOT NULL DEFAULT 0
        )`
      ], "write");
      return client;
    })().catch(function (error) {
      clientPromise = null;
      throw error;
    });
  }
  return clientPromise;
}

module.exports = { getDatabase };
