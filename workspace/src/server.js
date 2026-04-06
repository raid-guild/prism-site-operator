import express from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import {
  addChangeRequestComment,
  initDb,
  getContentMap,
  getChangeRequest,
  getSubscriber,
  createSubscriber,
  listSubscribers,
  createChangeRequest,
  createAsset,
  getPortfolioConfig,
  getPortfolioConfigRecord,
  listAssets,
  listChangeRequestComments,
  listChangeRequests,
  savePortfolioConfig,
  updateAsset,
  updateChangeRequestState,
} from './db.js';

const app = express();
const port = Number(process.env.PORT || 4433);
const adminPassword = process.env.ADMIN_PASSWORD || 'changeme';
const adminToken = process.env.ADMIN_TOKEN || adminPassword;

initDb();

const uploadsDir = path.resolve('uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

const upload = multer({ dest: uploadsDir });

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-admin-token');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/uploads', express.static(uploadsDir));

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  const headerToken = req.headers['x-admin-token'];
  return typeof headerToken === 'string' ? headerToken.trim() : '';
}

function requireAdmin(req, res, next) {
  if (getBearerToken(req) === adminToken) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'landing-admin-mvp' });
});

app.get('/api/content', (_req, res) => {
  res.json({ ok: true, content: getContentMap() });
});

app.get('/api/portfolio-config', (_req, res) => {
  res.json({ ok: true, config: getPortfolioConfig() });
});

app.post('/api/signup', (req, res) => {
  const { name, email, notes } = req.body;
  if (!email) return res.status(400).json({ error: 'email is required' });
  createSubscriber({ name, email, notes });
  res.json({ ok: true });
});

app.post('/api/change-request', upload.single('image'), (req, res) => {
  const requestType = req.body.requestType || 'content_change';
  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;
  const result = createChangeRequest({
    requestType,
    title: req.body.title,
    message: req.body.message,
    email: req.body.email,
    imagePath,
  });
  res.json({ ok: true, imagePath, requestId: result.lastInsertRowid });
});

app.post('/api/admin/login', (req, res) => {
  if (req.body.password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  res.json({ ok: true, token: adminToken });
});

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  res.json({
    ok: true,
    subscribers: listSubscribers(),
    changeRequests: listChangeRequests(),
    portfolioConfig: getPortfolioConfigRecord(),
  });
});

app.get('/api/admin/inquiries', requireAdmin, (_req, res) => {
  res.json({
    ok: true,
    inquiries: listSubscribers(),
  });
});

app.get('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const inquiryId = Number(req.params.id);
  if (!Number.isInteger(inquiryId) || inquiryId <= 0) {
    return res.status(400).json({ error: 'Invalid inquiry id' });
  }

  const inquiry = getSubscriber(inquiryId);
  if (!inquiry) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }

  return res.json({
    ok: true,
    inquiry,
  });
});

app.get('/api/admin/change-requests', requireAdmin, (_req, res) => {
  res.json({
    ok: true,
    requests: listChangeRequests(),
  });
});

app.get('/api/admin/change-requests/:id', requireAdmin, (req, res) => {
  const requestId = Number(req.params.id);
  if (!Number.isInteger(requestId) || requestId <= 0) {
    return res.status(400).json({ error: 'Invalid request id' });
  }

  const request = getChangeRequest(requestId);
  if (!request) {
    return res.status(404).json({ error: 'Request not found' });
  }

  return res.json({
    ok: true,
    request,
    comments: listChangeRequestComments(requestId),
  });
});

app.post('/api/admin/change-requests/:id/comments', requireAdmin, (req, res) => {
  const requestId = Number(req.params.id);
  const body = `${req.body?.body || ''}`.trim();
  const authorType = `${req.body?.authorType || 'admin'}`.trim() || 'admin';

  if (!Number.isInteger(requestId) || requestId <= 0) {
    return res.status(400).json({ error: 'Invalid request id' });
  }

  if (!getChangeRequest(requestId)) {
    return res.status(404).json({ error: 'Request not found' });
  }

  if (!body) {
    return res.status(400).json({ error: 'body is required' });
  }

  addChangeRequestComment({ requestId, authorType, body });
  return res.json({ ok: true });
});

app.post('/api/admin/change-requests/:id/state', requireAdmin, (req, res) => {
  const requestId = Number(req.params.id);
  const state = `${req.body?.state || ''}`.trim();
  const allowedStates = new Set(['pending', 'opened', 'closed']);

  if (!Number.isInteger(requestId) || requestId <= 0) {
    return res.status(400).json({ error: 'Invalid request id' });
  }

  if (!allowedStates.has(state)) {
    return res.status(400).json({ error: 'Invalid state' });
  }

  if (!getChangeRequest(requestId)) {
    return res.status(404).json({ error: 'Request not found' });
  }

  updateChangeRequestState(requestId, state);
  addChangeRequestComment({
    requestId,
    authorType: 'system',
    body: `State changed to ${state}.`,
  });

  return res.json({ ok: true });
});

app.post('/api/admin/change-requests', requireAdmin, (req, res) => {
  const requestType = `${req.body?.requestType || 'content_change'}`.trim();
  const title = `${req.body?.title || ''}`.trim();
  const message = `${req.body?.message || ''}`.trim();
  const email = `${req.body?.email || ''}`.trim() || null;

  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }

  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  const result = createChangeRequest({
    requestType,
    title,
    message,
    email,
    imagePath: null,
    authorType: 'admin',
  });

  return res.json({ ok: true, requestId: result.lastInsertRowid });
});

app.post('/api/admin/portfolio-config', requireAdmin, (req, res) => {
  const config = req.body?.config;
  if (!config || typeof config !== 'object' || Array.isArray(config)) {
    return res.status(400).json({ error: 'config object is required' });
  }

  savePortfolioConfig(config);
  return res.json({ ok: true, config: getPortfolioConfig() });
});

app.get('/api/admin/assets', requireAdmin, (_req, res) => {
  return res.json({ ok: true, assets: listAssets() });
});

app.post('/api/admin/assets/upload', requireAdmin, upload.array('file'), (req, res) => {
  const files = Array.isArray(req.files) ? req.files : [];

  if (!files.length) {
    return res.status(400).json({ error: 'file is required' });
  }

  const created = files.map((file) => {
    const assetUrl = `/api/uploads/${file.filename}`;
    const result = createAsset({
      filename: file.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      publicUrl: assetUrl,
      label: req.body?.label,
      tags: req.body?.tags,
      notes: req.body?.notes,
    });

    return {
      assetId: result.lastInsertRowid,
      publicUrl: assetUrl,
    };
  });

  return res.json({
    ok: true,
    assets: created,
  });
});

app.post('/api/admin/assets/:id', requireAdmin, (req, res) => {
  const assetId = Number(req.params.id);
  if (!Number.isInteger(assetId) || assetId <= 0) {
    return res.status(400).json({ error: 'Invalid asset id' });
  }

  updateAsset(assetId, {
    label: req.body?.label,
    tags: req.body?.tags,
    notes: req.body?.notes,
  });

  return res.json({ ok: true });
});

app.post('/api/ai/change-request-draft', async (req, res) => {
  const apiKey = process.env.VENICE_API_KEY;
  if (!apiKey) {
    return res.status(400).json({ error: 'VENICE_API_KEY is not configured' });
  }

  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'message is required' });

  try {
    const response = await fetch('https://api.venice.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'venice-uncensored',
        messages: [
          {
            role: 'system',
            content: 'Turn website change requests into a short structured admin draft. Return JSON with keys: summary, suggested_updates (array of {key, value}), and notes.'
          },
          {
            role: 'user',
            content: message,
          },
        ],
      }),
    });

    const data = await response.json();
    res.json({ ok: true, venice: data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`landing-admin-mvp listening on http://0.0.0.0:${port}`);
});
