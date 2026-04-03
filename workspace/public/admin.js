const loginForm = document.getElementById('login-form');
const refreshBtn = document.getElementById('refresh-btn');
const requestList = document.getElementById('request-list');
const requestEmpty = document.getElementById('request-empty');
const requestDetail = document.getElementById('request-detail');
const requestMeta = document.getElementById('request-meta');
const requestTitle = document.getElementById('request-title');
const requestState = document.getElementById('request-state');
const requestEmail = document.getElementById('request-email');
const requestType = document.getElementById('request-type');
const requestMessage = document.getElementById('request-message');
const requestImage = document.getElementById('request-image');
const commentList = document.getElementById('comment-list');
const commentForm = document.getElementById('comment-form');
const commentBody = document.getElementById('comment-body');
const currentTemplate = document.getElementById('current-template');
const templateRequestForm = document.getElementById('template-request-form');
const templateRequestNote = document.getElementById('template-request-note');

let selectedRequestId = null;
let stateFilter = 'all';
let requests = [];
let selectedTemplateId = 'classic';

function formatDate(value) {
  if (!value) return '';
  const date = new Date(value.replace(' ', 'T') + 'Z');
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

function setStatePill(element, state) {
  element.textContent = state;
  element.dataset.state = state;
}

function setSelectedTemplate(templateId) {
  selectedTemplateId = templateId;
  document.querySelectorAll('[data-template-id]').forEach((button) => {
    button.classList.toggle('active', button.dataset.templateId === templateId);
  });
}

function renderRequestList() {
  const filteredRequests = stateFilter === 'all'
    ? requests
    : requests.filter((request) => request.state === stateFilter);

  if (!filteredRequests.length) {
    requestList.innerHTML = '<p class="muted">No requests match this filter.</p>';
    return;
  }

  requestList.innerHTML = filteredRequests.map((request) => `
    <button
      type="button"
      class="request-item${request.id === selectedRequestId ? ' active' : ''}"
      data-request-id="${request.id}"
    >
      <div class="row">
        <strong>${request.title || 'Untitled request'}</strong>
        <span class="mini-pill" data-state="${request.state}">${request.state}</span>
      </div>
      <p class="muted">${request.email || 'No email provided'}</p>
      <p>${request.latest_comment || request.message || 'No details yet.'}</p>
      <div class="row muted small-text">
        <span>${request.comment_count} comments</span>
        <span>${formatDate(request.created_at)}</span>
      </div>
    </button>
  `).join('');
}

function renderComments(comments) {
  if (!comments.length) {
    commentList.innerHTML = '<p class="muted">No comments yet.</p>';
    return;
  }

  commentList.innerHTML = comments.map((comment) => `
    <article class="comment-item">
      <div class="row small-text">
        <strong>${comment.author_type}</strong>
        <span class="muted">${formatDate(comment.created_at)}</span>
      </div>
      <p>${comment.body}</p>
    </article>
  `).join('');
}

async function loadRequests({ keepSelection = true } = {}) {
  const res = await fetch('/api/admin/change-requests');
  const data = await res.json();

  if (!res.ok) {
    requestList.innerHTML = `<p class="muted">${data.error || 'Failed to load requests.'}</p>`;
    return;
  }

  requests = data.requests || [];
  if (!keepSelection) selectedRequestId = null;
  if (selectedRequestId && !requests.find((request) => request.id === selectedRequestId)) {
    selectedRequestId = null;
  }

  renderRequestList();

  if (selectedRequestId) {
    await loadRequestDetail(selectedRequestId);
  }
}

async function loadCurrentTemplate() {
  const res = await fetch('/api/portfolio-config');
  const data = await res.json();

  if (!res.ok) {
    currentTemplate.textContent = 'unknown';
    currentTemplate.dataset.state = '';
    return;
  }

  const templateId = data?.config?.templateId || 'classic';
  currentTemplate.textContent = `current: ${templateId}`;
  currentTemplate.dataset.state = '';
  setSelectedTemplate(templateId);

  document.querySelectorAll('[data-template-id]').forEach((button) => {
    button.classList.toggle('is-current', button.dataset.templateId === templateId);
  });
}

async function loadRequestDetail(requestId) {
  const res = await fetch(`/api/admin/change-requests/${requestId}`);
  const data = await res.json();

  if (!res.ok) {
    document.getElementById('comment-status').textContent = data.error || 'Failed to load request.';
    return;
  }

  const request = data.request;
  selectedRequestId = request.id;

  requestEmpty.classList.add('hidden');
  requestDetail.classList.remove('hidden');
  requestMeta.textContent = `Request #${request.id} • ${formatDate(request.created_at)}`;
  requestTitle.textContent = request.title || 'Untitled request';
  setStatePill(requestState, request.state);
  requestEmail.textContent = request.email || 'No email provided';
  requestType.textContent = request.request_type || 'unspecified';
  requestMessage.textContent = request.message || 'No request body provided.';

  if (request.image_path) {
    requestImage.textContent = request.image_path;
    requestImage.href = request.image_path;
  } else {
    requestImage.textContent = 'No image attached.';
    requestImage.removeAttribute('href');
  }

  renderComments(data.comments || []);
  renderRequestList();
}

async function updateRequestState(nextState) {
  if (!selectedRequestId) return;

  const res = await fetch(`/api/admin/change-requests/${selectedRequestId}/state`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ state: nextState }),
  });
  const data = await res.json();

  document.getElementById('state-status').textContent = res.ok
    ? `State updated to ${nextState}.`
    : (data.error || 'State update failed.');

  if (res.ok) {
    await loadRequests();
  }
}

async function addComment(body) {
  if (!selectedRequestId) return;

  const res = await fetch(`/api/admin/change-requests/${selectedRequestId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ body, authorType: 'admin' }),
  });
  const data = await res.json();

  document.getElementById('comment-status').textContent = res.ok
    ? 'Comment added.'
    : (data.error || 'Comment failed.');

  if (res.ok) {
    commentForm.reset();
    await loadRequests();
  }
}

async function createTemplateRequest() {
  const note = templateRequestNote.value.trim();
  const prettyTemplate = selectedTemplateId.charAt(0).toUpperCase() + selectedTemplateId.slice(1);
  const title = `Switch portfolio to ${prettyTemplate} template`;
  const message = [
    `Requested template change to \`${selectedTemplateId}\`.`,
    note ? `Notes: ${note}` : '',
  ].filter(Boolean).join('\n\n');

  const res = await fetch('/api/admin/change-requests', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      requestType: 'template_change',
      title,
      message,
    }),
  });
  const data = await res.json();

  document.getElementById('template-request-status').textContent = res.ok
    ? 'Template change request created.'
    : (data.error || 'Template request failed.');

  if (res.ok) {
    templateRequestForm.reset();
    setSelectedTemplate(selectedTemplateId);
    await loadRequests({ keepSelection: false });
    if (data.requestId) {
      await loadRequestDetail(data.requestId);
    }
  }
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
  if (res.ok) {
    loadCurrentTemplate();
    loadRequests({ keepSelection: false });
  }
});

refreshBtn?.addEventListener('click', () => {
  loadRequests();
  loadCurrentTemplate();
});

requestList?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-request-id]');
  if (!button) return;
  const requestId = Number(button.dataset.requestId);
  if (!Number.isInteger(requestId)) return;
  loadRequestDetail(requestId);
});

document.querySelectorAll('[data-state-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    stateFilter = button.dataset.stateFilter || 'all';
    document.querySelectorAll('[data-state-filter]').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    renderRequestList();
  });
});

document.querySelectorAll('[data-next-state]').forEach((button) => {
  button.addEventListener('click', () => {
    updateRequestState(button.dataset.nextState);
  });
});

document.querySelectorAll('[data-template-id]').forEach((button) => {
  button.addEventListener('click', () => {
    setSelectedTemplate(button.dataset.templateId || 'classic');
  });
});

commentForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const body = commentBody.value.trim();
  if (!body) return;
  await addComment(body);
});

templateRequestForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  await createTemplateRequest();
});
