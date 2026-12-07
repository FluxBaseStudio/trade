"use strict";

const { getDatabase } = require("../lib/database");
const { HttpError, sendJson, readJsonBody, assertSameOrigin, getSession } = require("../lib/auth");

const COLLECTIONS = ["tradeIdeas", "executions", "accounts", "payouts", "notes", "psychology", "expenses", "expenseCategories"];
const COLLECTION_SET = new Set(COLLECTIONS);
const MAX_BODY_BYTES = 4 * 1024 * 1024;
const MAX_EXPENSE_FILES = 5;
const MAX_EXPENSE_FILE_BYTES = Math.floor(2.5 * 1024 * 1024);
const EXPENSE_FILE_URL = /^data:(?:image\/(?:jpeg|png|webp|gif)|application\/(?:pdf|msword|vnd\.ms-excel|vnd\.openxmlformats-officedocument\.(?:wordprocessingml\.document|spreadsheetml\.sheet))|text\/(?:plain|csv));base64,([A-Za-z0-9+/]*={0,2})$/;

function validateExpense(record) {
  if (!["trading", "personal"].includes(record.scope) || typeof record.title !== "string" || !record.title.trim() || !Number.isFinite(Number(record.amount)) || Number(record.amount) <= 0 || !validateId(record.categoryId) || !record.date || Number.isNaN(new Date(record.date).getTime())) {
    throw new HttpError(400, "Wydatek ma nieprawidłową sekcję, nazwę, kategorię, kwotę lub datę.");
  }
  const attachments = Array.isArray(record.attachments) ? record.attachments : [];
  if (attachments.length > MAX_EXPENSE_FILES) throw new HttpError(413, "Do jednego wydatku można dodać maksymalnie 5 plików.");
  const bytes = attachments.reduce(function (sum, file) {
    const dataUrl = typeof file?.dataUrl === "string" ? file.dataUrl : "";
    const match = dataUrl.match(EXPENSE_FILE_URL);
    if (!match || typeof file.name !== "string" || file.name.length > 255) throw new HttpError(400, "Załącznik do wydatku ma nieprawidłowy format.");
    const base64 = match[1];
    const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;
    return sum + Math.max(0, Math.floor(base64.length * 3 / 4) - padding);
  }, 0);
  if (bytes > MAX_EXPENSE_FILE_BYTES) throw new HttpError(413, "Łączny rozmiar załączników nie może przekraczać 2,5 MB.");
}

function validateExpenseCategory(record) {
  if (!["trading", "personal"].includes(record.scope) || typeof record.name !== "string" || !record.name.trim() || record.name.length > 80) {
    throw new HttpError(400, "Kategoria wydatków ma nieprawidłową sekcję lub nazwę.");
  }
}

function requireLogin(req) {
  const session = getSession(req);
  if (!session) throw new HttpError(401, "Zaloguj się, aby otworzyć dane.");
  return session;
}

async function readAllData(db) {
  const result = await db.execute("SELECT collection, record_id, payload FROM records ORDER BY collection ASC, position ASC, created_at ASC, record_id ASC");
  const data = Object.fromEntries(COLLECTIONS.map(function (collection) { return [collection, []]; }));
  for (const row of result.rows) {
    if (!COLLECTION_SET.has(row.collection)) continue;
    try { data[row.collection].push(JSON.parse(row.payload)); }
    catch (error) { throw new HttpError(500, "W bazie jest rekord o nieprawidłowym formacie."); }
  }
  return data;
}

function validateId(value) {
  return typeof value === "string" && value.length > 0 && value.length <= 200 && !/[\u0000-\u001f]/.test(value);
}

function buildStatements(body) {
  if (!body || typeof body !== "object" || !Array.isArray(body.upserts) || !Array.isArray(body.deletes)) {
    throw new HttpError(400, "Brakuje listy zmian do zapisania.");
  }
  const statements = [];
  for (const item of body.deletes) {
    if (!item || !COLLECTION_SET.has(item.collection) || !validateId(item.id)) throw new HttpError(400, "Usuwany rekord ma nieprawidłowy identyfikator.");
    statements.push({ sql: "DELETE FROM records WHERE collection = ? AND record_id = ?", args: [item.collection, item.id] });
  }
  for (const item of body.upserts) {
    if (!item || !COLLECTION_SET.has(item.collection) || !item.record || typeof item.record !== "object" || Array.isArray(item.record) || !validateId(item.record.id)) {
      throw new HttpError(400, "Zapisywany rekord ma nieprawidłowy format.");
    }
    if (item.collection === "expenses") validateExpense(item.record);
    if (item.collection === "expenseCategories") validateExpenseCategory(item.record);
    const payload = JSON.stringify(item.record);
    if (Buffer.byteLength(payload, "utf8") > MAX_BODY_BYTES) throw new HttpError(413, "Zdjęcia lub opis jednego rekordu są za duże.");
    const position = Number.isInteger(item.position) && item.position >= 0 ? item.position : 0;
    const createdAt = typeof item.record.createdAt === "string" ? item.record.createdAt.slice(0, 40) : "";
    statements.push({
      sql: `INSERT INTO records (collection, record_id, payload, created_at, updated_at, position)
        VALUES (?, ?, ?, ?, ?, ?)
        ON CONFLICT(collection, record_id) DO UPDATE SET payload = excluded.payload,
          updated_at = excluded.updated_at, position = excluded.position`,
      args: [item.collection, item.record.id, payload, createdAt, new Date().toISOString(), position]
    });
  }
  if (!statements.length) throw new HttpError(400, "Brak zmian do zapisania.");
  return statements;
}

module.exports = async function handler(req, res) {
  try {
    const session = requireLogin(req);
    const db = await getDatabase();
    if (req.method === "GET") {
      sendJson(res, 200, { data: await readAllData(db), username: session.username });
      return;
    }
    if (req.method === "PUT") {
      assertSameOrigin(req);
      const body = await readJsonBody(req, MAX_BODY_BYTES);
      const statements = buildStatements(body);
      await db.batch(statements, "write");
      sendJson(res, 200, { saved: true, upserted: body.upserts.length, deleted: body.deletes.length });
      return;
    }
    res.setHeader("Allow", "GET, PUT");
    throw new HttpError(405, "Ta metoda nie jest dostępna.");
  } catch (error) {
    const status = Number(error && error.status) || 500;
    const message = status === 500 ? "Nie udało się odczytać ani zapisać danych w bazie SQLite." : error.message;
    sendJson(res, status, { error: message });
  }
};
