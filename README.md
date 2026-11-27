# Sheryar AI server (Phase 2)

Express, Prisma and PostgreSQL. This phase is the dashboard API only. WhatsApp, AI and calls arrive in Phases 3 to 6.

## Run it locally
1. `npm install` (also runs `prisma generate`)
2. `cp .env.example .env`, then fill in `DATABASE_URL`, `JWT_SECRET`, `ENCRYPTION_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`
3. `npm run db:migrate -- --name init` creates the tables
4. `npm run db:seed` adds the admin user, default settings, knowledge base and starter FAQs
5. `npm run dev`, then open http://localhost:4000/api/health

## Try it
```
TOKEN=$(curl -s localhost:4000/api/auth/login -H 'content-type: application/json' \
  -d '{"email":"you@example.com","password":"your-password"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
curl -s localhost:4000/api/settings -H "authorization: Bearer $TOKEN"
```

## Endpoints
All under `/api`, JSON. Public: `GET /health`, `POST /auth/login`.
Signed in (`Authorization: Bearer <token>`): `GET /auth/me`, `GET /stats`, `GET /integrations`, `GET /contacts?q=`, `PATCH /contacts/:id`, `GET /conversations`, `GET /conversations/:id/messages`, `PATCH /conversations/:id`, `POST /conversations/:id/messages`, `GET /responses`, `GET /calls`, `GET|PUT /knowledge`, `GET|POST /faqs`, `DELETE /faqs/:id`, `GET|PUT /settings`.

## Security notes
- Message text is encrypted with AES-256-GCM using `ENCRYPTION_KEY`. Lose the key and stored messages cannot be read.
- Phone numbers are stored as plain text so contacts can be looked up.
- Logs redact tokens, passwords, phone numbers and message text.
- Never commit `.env`.
