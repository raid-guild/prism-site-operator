#!/usr/bin/env node

const BASE_URL = process.env.PORTFOLIO_API_BASE || 'http://127.0.0.1:4433';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'changeme';
const MAX_REQUESTS = Number(process.env.MAX_REQUESTS || 5);

const TEMPLATE_MAP = new Map([
  ['classic', 'classic'],
  ['editorial', 'editorial'],
  ['portrait showcase', 'portrait_showcase'],
  ['editorial grid', 'editorial_grid'],
  ['cinematic residence', 'cinematic_residence'],
  ['service studio', 'service_studio'],
]);

const PALETTE_MAP = new Map([
  ['paper ink', 'paper_ink'],
  ['charcoal editorial', 'charcoal_editorial'],
  ['sage studio', 'sage_studio'],
  ['sand mono', 'sand_mono'],
]);

async function api(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-token': ADMIN_TOKEN,
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  if (!response.ok) {
    throw new Error(`${path} -> ${response.status} ${JSON.stringify(data)}`);
  }

  return data;
}

function normalizeWhitespace(value) {
  return `${value || ''}`.replace(/\s+/g, ' ').trim();
}

function findMappedValue(message, label, map) {
  const lower = `${message || ''}`.toLowerCase();
  const idx = lower.indexOf(label.toLowerCase());
  if (idx === -1) return null;

  const after = message.slice(idx + label.length);
  const firstLine = after.split(/\r?\n/, 1)[0].replace(/^\s*[:\-]?\s*/, '').trim();
  if (!firstLine) return null;

  const normalized = firstLine.toLowerCase();
  for (const [key, value] of map.entries()) {
    if (normalized.includes(key)) return value;
  }
  return null;
}

function extractLogoFromMessage(message) {
  const lines = `${message || ''}`.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const match = line.match(/^logo(?:\s+url)?\s*[:\-]\s*(\S+)(?:\s+(.+))?$/i);
    if (!match) continue;

    const url = match[1];
    const altRaw = match[2] || '';

    if (!/^https?:\/\//i.test(url) && !url.startsWith('/')) {
      continue;
    }

    const alt = normalizeWhitespace(altRaw) || 'Site logo';
    return { url, alt };
  }

  return null;
}

function extractProjectName(message) {
  const match = message.match(/project called\s+([^\.\n]+)/i);
  return match ? match[1].trim().replace(/^['"]|['"]$/g, '') : null;
}

function buildProjectFromMessage(message) {
  const name = extractProjectName(message);
  if (!name) return null;

  let summary = normalizeWhitespace(message)
    .replace(/^add a portfolio item for a project called\s+[^.]+\.?/i, '')
    .replace(/^it'?s\s+/i, '')
    .trim();

  if (!summary) {
    summary = 'A new portfolio project added from a change request.';
  }

  summary = summary
    .replace(/\binfinite monker theorem\b/gi, 'infinite monkey theorem')
    .replace(/\bhamlet's to be or not to be soliloquy\b/gi, 'Hamlet\'s “To be, or not to be” soliloquy');

  return {
    name,
    summary: summary.charAt(0).toUpperCase() + summary.slice(1),
    href: '#contact',
    image: '',
    tags: ['portfolio'],
  };
}

async function addComment(requestId, body) {
  await api(`/api/admin/change-requests/${requestId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ authorType: 'admin', body }),
  });
}

async function setState(requestId, state) {
  await api(`/api/admin/change-requests/${requestId}/state`, {
    method: 'POST',
    body: JSON.stringify({ state }),
  });
}

async function saveConfig(config) {
  await api('/api/admin/portfolio-config', {
    method: 'POST',
    body: JSON.stringify({ config }),
  });
}

function ensureArray(value) {
  return Array.isArray(value) ? value : [];
}

async function main() {
  const current = await fetch(`${BASE_URL}/api/portfolio-config`).then((res) => res.json());
  const config = current.config || {};
  const list = await api('/api/admin/change-requests');
  const requests = ensureArray(list.requests)
    .filter((request) => request && ['pending', 'opened'].includes(request.state))
    .sort((a, b) => a.id - b.id)
    .slice(0, MAX_REQUESTS);

  if (!requests.length) {
    console.log('NO_CHANGES');
    return;
  }

  const summaries = [];

  for (const request of requests) {
    const message = `${request.message || ''}`;
    const updates = [];
    let changed = false;

    const templateId = findMappedValue(message, 'Template direction', TEMPLATE_MAP);
    if (templateId && config.templateId !== templateId) {
      config.templateId = templateId;
      updates.push(`template → ${templateId}`);
      changed = true;
    }

    const paletteId = findMappedValue(message, 'Palette direction', PALETTE_MAP);
    if (paletteId) {
      config.theme = { ...(config.theme || {}), paletteId };
      updates.push(`palette → ${paletteId}`);
      changed = true;
    }

    const logo = extractLogoFromMessage(message);
    if (logo) {
      config.brand = config.brand || {};
      config.brand.logo = {
        ...(config.brand.logo || {}),
        url: logo.url,
        alt: logo.alt,
      };
      updates.push('logo → updated');
      changed = true;
    }

    const project = buildProjectFromMessage(message);
    if (project) {
      const projects = ensureArray(config.projects);
      const existingIndex = projects.findIndex((item) => `${item?.name || ''}`.toLowerCase() === project.name.toLowerCase());
      if (existingIndex >= 0) {
        projects[existingIndex] = { ...projects[existingIndex], ...project };
        updates.push(`updated project “${project.name}”`);
      } else {
        projects.push(project);
        updates.push(`added project “${project.name}”`);
      }
      config.projects = projects;
      changed = true;
    }

    if (changed) {
      await saveConfig(config);
      await addComment(request.id, `Applied automatically via script: ${updates.join('; ')}.`);
      await setState(request.id, 'closed');
      summaries.push(`#${request.id}: ${updates.join(', ')}`);
    } else {
      await addComment(request.id, 'Auto-resolver script could not confidently interpret this request, so it was left open for manual review.');
      await setState(request.id, 'opened');
      summaries.push(`#${request.id}: left open for manual review`);
    }
  }

  console.log(`Resolved ${summaries.length} request(s):\n- ${summaries.join('\n- ')}`);
}

main().catch((error) => {
  console.error(`AUTO_RESOLVER_ERROR: ${error.stack || error.message}`);
  process.exit(1);
});
