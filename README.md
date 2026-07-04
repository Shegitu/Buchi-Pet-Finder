# PetFinder

Full-stack pet adoption platform: Node.js/Express API backed by PostgreSQL, plus a React (Vite) frontend.

## Structure

```
app/
  backend/     Express API, PostgreSQL access, file uploads
  frontend/    React app (Vite)
```

## Backend setup

```
cd backend
cp .env.example .env
npm install
npm run migrate
npm run dev
```

Runs on `http://localhost:5000`. Requires a running PostgreSQL instance matching the credentials in `.env`.

## Frontend setup

```
cd frontend
cp .env.example .env
npm install
npm run dev
```

Runs on `http://localhost:5173` and proxies `/api` and `/uploads` to the backend.

## API Endpoints

- `POST /api/add_customer` `{ name, phone }`
- `POST /api/create_pet` multipart form: `type, gender, size, age, goodWithChildren, name, owner, photos[]`
- `POST /api/get_pets` `{ type[], gender[], size[], age[], goodWithChildren, limit }` — merges local shelter pets with live results from an external dog API
- `POST /api/adopt` `{ customerId, petId }`
- `GET /api/get_adoption_requests?from_date=YYYY-MM-DD&to_date=YYYY-MM-DD`
- `POST /api/generate_report` `{ fromDate, toDate }`
- `GET /api/customers`, `GET/DELETE /api/customers/:id`
- `GET/DELETE /api/pets/:id`, `POST /api/pets/:id/photos`, `GET /api/pets/filter?type=`
- `GET /api/adoptions`, `PATCH /api/adoptions/:id/status`, `DELETE /api/adoptions/:id`

## Database

Schema lives in `backend/src/db/schema.sql` (tables: `customers`, `pets`, `adoptions`). Run `npm run migrate` to apply it.
