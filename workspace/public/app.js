async function loadContent() {
  const res = await fetch('/api/content');
  const data = await res.json();
  const content = data.content || {};
  document.getElementById('hero_title').textContent = content.hero_title || 'Landing page';
  document.getElementById('hero_subtitle').textContent = content.hero_subtitle || '';
}

const signupForm = document.getElementById('signup-form');
signupForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(signupForm);
  const payload = Object.fromEntries(formData.entries());
  const res = await fetch('/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  document.getElementById('signup-status').textContent = res.ok ? 'Saved.' : 'Failed.';
  if (res.ok) signupForm.reset();
});

const requestForm = document.getElementById('request-form');
requestForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(requestForm);
  const res = await fetch('/api/change-request', {
    method: 'POST',
    body: formData,
  });
  document.getElementById('request-status').textContent = res.ok ? 'Request saved.' : 'Failed.';
  if (res.ok) requestForm.reset();
});

loadContent();
