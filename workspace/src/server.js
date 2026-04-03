import express from 'express';
import cookieParser from 'cookie-parser';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import {
  initDb,
  getContentMap,
  listContent,
  upsertContent,
  createSubscriber,
  listSubscribers,
  createChangeRequest,
  listChangeRequests,
} from './db.js';

const app = express();
const port = Number(process.env.PORT || 4433);
const adminPassword = process.env.ADMIN_PASSWORD || 'changeme';

initDb();

const uploadsDir = path.resolve('uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

const upload = multer({ dest: uploadsDir });

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/uploads', express.static(uploadsDir));
app.use(express.static(path.resolve('public')));

function requireAdmin(req, res, next) {
  if (req.cookies.admin_session === adminPassword) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'landing-admin-mvp' });
});

app.get('/api/content', (_req, res) => {
  res.json({ ok: true, content: getContentMap() });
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
  createChangeRequest({
    requestType,
    message: req.body.message,
    email: req.body.email,
    imagePath,
  });
  res.json({ ok: true, imagePath });
});

app.post('/api/admin/login', (req, res) => {
  if (req.body.password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }
  res.cookie('admin_session', adminPassword, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
  });
  res.json({ ok: true });
});

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  res.json({
    ok: true,
    content: listContent(),
    subscribers: listSubscribers(),
    changeRequests: listChangeRequests(),
  });
});

app.post('/api/admin/content', requireAdmin, (req, res) => {
  const { key, value } = req.body;
  if (!key) return res.status(400).json({ error: 'key is required' });
  upsertContent(key, value || '');
  res.json({ ok: true });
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

app.get('/admin', (_req, res) => {
  res.sendFile(path.resolve('public/admin.html'));
});

app.listen(port, () => {
  console.log(`landing-admin-mvp listening on http://0.0.0.0:${port}`);
});
