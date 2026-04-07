import fs from 'fs';
import path from 'path';
import Database from 'better-sqlite3';

const dataDir = path.resolve('data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'site.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

const defaultPortfolioConfig = {
  templateId: 'classic',
  theme: {
    paletteId: 'paper_ink',
  },
  brand: {
    logo: {
      url: '',
      alt: '',
    },
  },
  seo: {
    title: 'Deke — Personal Portfolio',
    description: 'Simple personal portfolio starter built with Next.js and a lightweight admin workflow.',
    ogImage: {
      url: '',
      alt: '',
    },
  },
  hero: {
    eyebrow: 'Personal site MVP',
    title: "I design simple web experiences that don't feel templated.",
    subtitle:
      'I help founders, creatives, and small teams launch clean landing pages and portfolio sites with better messaging, tighter structure, and a lightweight admin flow behind the scenes.',
    primaryCta: {
      label: 'View work',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Start a project',
      href: '#contact',
    },
    image: {
      url: '',
      alt: '',
    },
    metrics: [
      { label: 'Years experience', value: '8' },
      { label: 'Satisfaction', value: '100%' },
      { label: 'Projects done', value: '48' },
    ],
    clients: ['North Studio', 'Culver Guild', 'Serenity Hotel', 'Archive Collective'],
  },
  profile: {
    name: 'Deke',
    tagline: 'Designer and builder for clean portfolio sites and simple landing pages.',
    location: 'Remote, available for freelance projects',
    email: 'hello@example.com',
    avatar: {
      url: '',
      alt: '',
    },
    bio: 'I help founders and small teams turn loose positioning into sharper websites with stronger hierarchy, cleaner structure, and content that feels more intentional.',
    contactLines: ['Remote', 'Denver, Colorado', 'hello@example.com', '+1 (555) 555-0184'],
    socialLinks: [
      { label: 'Email', href: 'mailto:hello@example.com' },
      { label: 'GitHub', href: 'https://github.com/' },
      { label: 'LinkedIn', href: 'https://linkedin.com/' },
    ],
  },
  services: [
    'Portfolio sites that feel polished, personal, and fast.',
    'Landing pages for small businesses that need something simple and credible.',
    'Ongoing content updates without wrestling a bloated CMS.',
  ],
  projects: [
    {
      name: 'Studio North',
      summary: 'A clean portfolio refresh for a product designer, with writing samples and case studies.',
      href: '#contact',
      image: '',
      tags: ['portfolio', 'case studies'],
    },
    {
      name: 'Harbor Health',
      summary: 'Simple service business site with trust signals, FAQs, and better conversion-focused copy.',
      href: '#contact',
      image: '',
      tags: ['service business', 'conversion'],
    },
    {
      name: 'Signal Workshop',
      summary: 'Single-page launch site for a small consultancy with strong messaging and contact capture.',
      href: '#contact',
      image: '',
      tags: ['consulting', 'launch site'],
    },
  ],
  about: {
    title: 'A simple, credible web presence beats a loud one.',
    body:
      'This starter is intentionally lean. It gives you a tasteful personal portfolio layout that we can later connect to your local content API, admin panel, image uploads, and deployment flow.',
    image: {
      url: '',
      alt: '',
    },
  },
  contact: {
    title: 'Start a conversation',
    buttonLabel: 'Send inquiry',
  },
  sections: [
    { id: 'services', enabled: true },
    { id: 'projects', enabled: true },
    { id: 'about', enabled: true },
    { id: 'contact', enabled: true },
  ],
};

function normalizeImageAsset(input, fallback) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fallback;
  return {
    url: typeof input.url === 'string' ? input.url : fallback.url,
    alt: typeof input.alt === 'string' ? input.alt : fallback.alt,
  };
}

function parsePortfolioConfig(configJson) {
  if (!configJson) return defaultPortfolioConfig;

  try {
    const parsed = JSON.parse(configJson);
    if (!parsed || typeof parsed !== 'object') return defaultPortfolioConfig;

    const seo = parsed.seo && typeof parsed.seo === 'object' ? parsed.seo : {};
    const brand = parsed.brand && typeof parsed.brand === 'object' ? parsed.brand : {};
    const theme = parsed.theme && typeof parsed.theme === 'object' ? parsed.theme : {};
    const hero = parsed.hero && typeof parsed.hero === 'object' ? parsed.hero : {};
    const primaryCta = hero.primaryCta && typeof hero.primaryCta === 'object' ? hero.primaryCta : {};
    const secondaryCta = hero.secondaryCta && typeof hero.secondaryCta === 'object' ? hero.secondaryCta : {};
    const profile = parsed.profile && typeof parsed.profile === 'object' ? parsed.profile : {};
    const about = parsed.about && typeof parsed.about === 'object' ? parsed.about : {};
    const contact = parsed.contact && typeof parsed.contact === 'object' ? parsed.contact : {};

    return {
      templateId: typeof parsed.templateId === 'string' ? parsed.templateId : defaultPortfolioConfig.templateId,
      theme: {
        paletteId:
          typeof theme.paletteId === 'string' ? theme.paletteId : defaultPortfolioConfig.theme.paletteId,
      },
      brand: {
        logo: normalizeImageAsset(brand.logo, defaultPortfolioConfig.brand.logo),
      },
      seo: {
        title: typeof seo.title === 'string' ? seo.title : defaultPortfolioConfig.seo.title,
        description:
          typeof seo.description === 'string' ? seo.description : defaultPortfolioConfig.seo.description,
        ogImage: normalizeImageAsset(seo.ogImage, defaultPortfolioConfig.seo.ogImage),
      },
      hero: {
        eyebrow: typeof hero.eyebrow === 'string' ? hero.eyebrow : defaultPortfolioConfig.hero.eyebrow,
        title: typeof hero.title === 'string' ? hero.title : defaultPortfolioConfig.hero.title,
        subtitle: typeof hero.subtitle === 'string' ? hero.subtitle : defaultPortfolioConfig.hero.subtitle,
        image: normalizeImageAsset(hero.image, defaultPortfolioConfig.hero.image),
        metrics: Array.isArray(hero.metrics) && hero.metrics.length
          ? hero.metrics
              .filter((metric) => metric && typeof metric === 'object')
              .map((metric) => ({
                label: typeof metric.label === 'string' ? metric.label : '',
                value: typeof metric.value === 'string' ? metric.value : '',
              }))
              .filter((metric) => metric.label && metric.value)
          : defaultPortfolioConfig.hero.metrics,
        clients: Array.isArray(hero.clients) && hero.clients.length
          ? hero.clients.filter((client) => typeof client === 'string')
          : defaultPortfolioConfig.hero.clients,
        primaryCta: {
          label:
            typeof primaryCta.label === 'string'
              ? primaryCta.label
              : defaultPortfolioConfig.hero.primaryCta.label,
          href:
            typeof primaryCta.href === 'string'
              ? primaryCta.href
              : defaultPortfolioConfig.hero.primaryCta.href,
        },
        secondaryCta: {
          label:
            typeof secondaryCta.label === 'string'
              ? secondaryCta.label
              : defaultPortfolioConfig.hero.secondaryCta.label,
          href:
            typeof secondaryCta.href === 'string'
              ? secondaryCta.href
              : defaultPortfolioConfig.hero.secondaryCta.href,
        },
      },
      profile: {
        name: typeof profile.name === 'string' ? profile.name : defaultPortfolioConfig.profile.name,
        tagline: typeof profile.tagline === 'string' ? profile.tagline : defaultPortfolioConfig.profile.tagline,
        location:
          typeof profile.location === 'string' ? profile.location : defaultPortfolioConfig.profile.location,
        email: typeof profile.email === 'string' ? profile.email : defaultPortfolioConfig.profile.email,
        avatar: normalizeImageAsset(profile.avatar, defaultPortfolioConfig.profile.avatar),
        bio: typeof profile.bio === 'string' ? profile.bio : defaultPortfolioConfig.profile.bio,
        contactLines: Array.isArray(profile.contactLines) && profile.contactLines.length
          ? profile.contactLines.filter((line) => typeof line === 'string')
          : defaultPortfolioConfig.profile.contactLines,
        socialLinks: Array.isArray(profile.socialLinks) && profile.socialLinks.length
          ? profile.socialLinks
              .filter((link) => link && typeof link === 'object')
              .map((link) => ({
                label: typeof link.label === 'string' ? link.label : 'Link',
                href: typeof link.href === 'string' ? link.href : '#',
              }))
          : defaultPortfolioConfig.profile.socialLinks,
      },
      services: Array.isArray(parsed.services) && parsed.services.length
        ? parsed.services.filter((item) => typeof item === 'string')
        : defaultPortfolioConfig.services,
      projects: Array.isArray(parsed.projects) && parsed.projects.length
        ? parsed.projects
            .filter((project) => project && typeof project === 'object')
            .map((project) => ({
              name: typeof project.name === 'string' ? project.name : 'Untitled project',
              summary: typeof project.summary === 'string' ? project.summary : '',
              href: typeof project.href === 'string' ? project.href : '#contact',
              image: typeof project.image === 'string' ? project.image : '',
              tags: Array.isArray(project.tags) ? project.tags.filter((tag) => typeof tag === 'string') : [],
            }))
        : defaultPortfolioConfig.projects,
      about: {
        title: typeof about.title === 'string' ? about.title : defaultPortfolioConfig.about.title,
        body: typeof about.body === 'string' ? about.body : defaultPortfolioConfig.about.body,
        image: normalizeImageAsset(about.image, defaultPortfolioConfig.about.image),
      },
      contact: {
        title: typeof contact.title === 'string' ? contact.title : defaultPortfolioConfig.contact.title,
        buttonLabel:
          typeof contact.buttonLabel === 'string'
            ? contact.buttonLabel
            : defaultPortfolioConfig.contact.buttonLabel,
      },
      sections: Array.isArray(parsed.sections) && parsed.sections.length
        ? parsed.sections
            .filter((section) => section && typeof section === 'object')
            .map((section) => ({
              id: typeof section.id === 'string' ? section.id : '',
              enabled: Boolean(section.enabled),
            }))
            .filter((section) => section.id)
        : defaultPortfolioConfig.sections,
    };
  } catch {
    return defaultPortfolioConfig;
  }
}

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
      title TEXT,
      request_type TEXT NOT NULL,
      message TEXT,
      email TEXT,
      image_path TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      state TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS portfolio_configs (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      config_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS change_request_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      request_id INTEGER NOT NULL,
      author_type TEXT NOT NULL,
      body TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (request_id) REFERENCES change_requests(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      original_name TEXT NOT NULL,
      mime_type TEXT,
      size_bytes INTEGER,
      public_url TEXT NOT NULL,
      label TEXT,
      tags TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const changeRequestColumns = db.prepare(`PRAGMA table_info(change_requests)`).all();
  const columnNames = new Set(changeRequestColumns.map((column) => column.name));

  if (!columnNames.has('title')) {
    db.exec(`ALTER TABLE change_requests ADD COLUMN title TEXT`);
  }

  if (!columnNames.has('state')) {
    db.exec(`ALTER TABLE change_requests ADD COLUMN state TEXT NOT NULL DEFAULT 'pending'`);
    db.exec(`
      UPDATE change_requests
      SET state = CASE
        WHEN status = 'closed' THEN 'closed'
        WHEN status = 'in_progress' THEN 'opened'
        ELSE 'pending'
      END
      WHERE state IS NULL OR state = ''
    `);
  }

  const seed = db.prepare(`
    INSERT INTO content (key, value)
    VALUES (?, ?)
    ON CONFLICT(key) DO NOTHING
  `);

  seed.run('site_title', 'Prism Landing Page');
  seed.run('hero_title', 'A simple landing page you can actually manage.');
  seed.run('hero_subtitle', 'Collect signups, review change requests, and keep content editable from one tiny admin.');
  seed.run('cta_text', 'Join the waitlist');

  db.prepare(`
    INSERT INTO portfolio_configs (id, config_json)
    VALUES (1, ?)
    ON CONFLICT(id) DO NOTHING
  `).run(JSON.stringify(defaultPortfolioConfig, null, 2));
}

export function getContentMap() {
  const rows = db.prepare('SELECT key, value, updated_at FROM content ORDER BY key').all();
  return Object.fromEntries(rows.map((row) => [row.key, row.value]));
}

export function listContent() {
  return db.prepare('SELECT key, value, updated_at FROM content ORDER BY key').all();
}

export function getPortfolioConfig() {
  const row = db.prepare('SELECT config_json, updated_at FROM portfolio_configs WHERE id = 1').get();
  return parsePortfolioConfig(row?.config_json);
}

export function getPortfolioConfigRecord() {
  const row = db.prepare('SELECT config_json, updated_at FROM portfolio_configs WHERE id = 1').get();

  return {
    config: parsePortfolioConfig(row?.config_json),
    updated_at: row?.updated_at ?? null,
  };
}

export function savePortfolioConfig(config) {
  const normalizedConfig = JSON.stringify(config, null, 2);

  return db.prepare(`
    INSERT INTO portfolio_configs (id, config_json, updated_at)
    VALUES (1, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET
      config_json = excluded.config_json,
      updated_at = CURRENT_TIMESTAMP
  `).run(normalizedConfig);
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

export function getSubscriber(subscriberId) {
  return db.prepare(`
    SELECT *
    FROM subscribers
    WHERE id = ?
  `).get(subscriberId);
}

export function createChangeRequest({ requestType, title, message, email, imagePath, authorType = 'user' }) {
  const normalizedTitle = (title || message || 'Untitled change request').trim().slice(0, 120);

  const result = db.prepare(`
    INSERT INTO change_requests (request_type, message, email, image_path)
    VALUES (?, ?, ?, ?)
  `).run(requestType, message || null, email || null, imagePath || null);

  db.prepare(`
    UPDATE change_requests
    SET title = ?, state = COALESCE(NULLIF(state, ''), 'pending')
    WHERE id = ?
  `).run(normalizedTitle, result.lastInsertRowid);

  if (message) {
    addChangeRequestComment({
      requestId: result.lastInsertRowid,
      authorType,
      body: message,
    });
  }

  return result;
}

export function listChangeRequests() {
  return db.prepare(`
    SELECT
      cr.*,
      (
        SELECT COUNT(*)
        FROM change_request_comments crc
        WHERE crc.request_id = cr.id
      ) AS comment_count,
      (
        SELECT body
        FROM change_request_comments crc
        WHERE crc.request_id = cr.id
        ORDER BY crc.id DESC
        LIMIT 1
      ) AS latest_comment,
      (
        SELECT created_at
        FROM change_request_comments crc
        WHERE crc.request_id = cr.id
        ORDER BY crc.id DESC
        LIMIT 1
      ) AS latest_comment_at
    FROM change_requests cr
    ORDER BY cr.id DESC
  `).all();
}

export function getChangeRequest(requestId) {
  return db.prepare(`
    SELECT *
    FROM change_requests
    WHERE id = ?
  `).get(requestId);
}

export function listChangeRequestComments(requestId) {
  return db.prepare(`
    SELECT *
    FROM change_request_comments
    WHERE request_id = ?
    ORDER BY id ASC
  `).all(requestId);
}

export function addChangeRequestComment({ requestId, authorType, body }) {
  return db.prepare(`
    INSERT INTO change_request_comments (request_id, author_type, body)
    VALUES (?, ?, ?)
  `).run(requestId, authorType, body);
}

export function updateChangeRequestState(requestId, state) {
  return db.prepare(`
    UPDATE change_requests
    SET state = ?
    WHERE id = ?
  `).run(state, requestId);
}

export function createAsset({ filename, originalName, mimeType, sizeBytes, publicUrl, label, tags, notes }) {
  return db.prepare(`
    INSERT INTO assets (filename, original_name, mime_type, size_bytes, public_url, label, tags, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    filename,
    originalName,
    mimeType || null,
    typeof sizeBytes === 'number' ? sizeBytes : null,
    publicUrl,
    label || null,
    tags || null,
    notes || null,
  );
}

export function listAssets() {
  return db.prepare(`
    SELECT *
    FROM assets
    ORDER BY id DESC
  `).all();
}

export function updateAsset(assetId, { label, tags, notes }) {
  return db.prepare(`
    UPDATE assets
    SET label = ?, tags = ?, notes = ?
    WHERE id = ?
  `).run(label || null, tags || null, notes || null, assetId);
}

export { defaultPortfolioConfig };
export default db;
