# Landing Admin MVP

Simple MVP for a landing page with:

- editable content stored in SQLite
- signup form
- content/image change requests
- tiny password-based admin page
- optional Venice-powered draft parsing endpoint

## Run

```bash
npm install
npm run db:init
ADMIN_PASSWORD=changeme PORT=4433 npm run start
```

Open:

- Landing page: `http://localhost:4433/`
- Admin: `http://localhost:4433/admin`
- Health: `http://localhost:4433/api/health`

## Env

- `PORT` default `4433`
- `ADMIN_PASSWORD` default `changeme`
- `VENICE_API_KEY` optional for `/api/ai/change-request-draft`

## API

### Public
- `GET /api/content`
- `POST /api/signup`
- `POST /api/change-request`
- `GET /api/health`

### Admin
- `POST /api/admin/login`
- `GET /api/admin/overview`
- `POST /api/admin/content`

### AI helper
- `POST /api/ai/change-request-draft`

Example:

```bash
curl -X POST http://127.0.0.1:4433/api/signup \
  -H 'Content-Type: application/json' \
  -d '{"name":"Deke","email":"deke@example.com","notes":"Interested in a simple landing page CMS"}'
```
