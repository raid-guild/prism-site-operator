import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

const dataDir = path.resolve('data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'site.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS content (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT NOT NULL,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS change_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      request_type TEXT NOT NULL,
      message TEXT,
      email TEXT,
      image_path TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const seed = db.prepare(`
    INSERT INTO content (key, value)
    VALUES (?, ?)
    ON CONFLICT(key) DO NOTHING
  `);

  seed.run('site_title', 'Prism Landing Page');
  seed.run('hero_title', 'A simple landing page you can actually manage.');
  seed.run('hero_subtitle', 'Collect signups, review change requests, and keep content editable from one tiny admin.');
  seed.run('cta_text', 'Join the waitlist');
}

export function getContentMap() {
  const rows = db.prepare('SELECT key, value, updated_at FROM content ORDER BY key').all();
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

export function listContent() {
  return db.prepare('SELECT key, value, updated_at FROM content ORDER BY key').all();
}

export function upsertContent(key, value) {
  return db.prepare(`
    INSERT INTO content (key, value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP
  `).run(key, value);
}

export function createSubscriber({ name, email, notes }) {
  return db.prepare(`
    INSERT INTO subscribers (name, email, notes)
    VALUES (?, ?, ?)
  `).run(name || null, email, notes || null);
}

export function listSubscribers() {
  return db.prepare('SELECT * FROM subscribers ORDER BY id DESC').all();
}

export function createChangeRequest({ requestType, message, email, imagePath }) {
  return db.prepare(`
    INSERT INTO change_requests (request_type, message, email, image_path)
    VALUES (?, ?, ?, ?)
  `).run(requestType, message || null, email || null, imagePath || null);
}

export function listChangeRequests() {
  return db.prepare('SELECT * FROM change_requests ORDER BY id DESC').all();
}

export default db;
