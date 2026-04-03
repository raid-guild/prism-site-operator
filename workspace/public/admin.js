const loginForm = document.getElementById('login-form');
const contentForm = document.getElementById('content-form');
const overview = document.getElementById('overview');
const refreshBtn = document.getElementById('refresh-btn');

async function refreshOverview() {
  const res = await fetch('/api/admin/overview');
  const data = await res.json();
  overview.textContent = JSON.stringify(data, null, 2);
}

loginForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const body = Object.fromEntries(formData.entries());
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  document.getElementById('login-status').textContent = res.ok ? 'Logged in.' : 'Login failed.';
});

contentForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(contentForm);
  const body = Object.fromEntries(formData.entries());
  const res = await fetch('/api/admin/content', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  document.getElementById('content-status').textContent = res.ok ? 'Saved.' : 'Save failed.';
  if (res.ok) refreshOverview();
});

refreshBtn?.addEventListener('click', refreshOverview);
