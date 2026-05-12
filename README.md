# Frontend Pragmata

A Next.js frontend project built to connect with the existing backend at `http://localhost:3000`.

## Run frontend

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open in browser:

```bash
http://localhost:3001
```

## Backend API

This frontend expects the following endpoints:

- `GET /api/movies`
- `GET /api/movies/:id`
- `POST /api/movies`

If the backend runs on a different port, update `.env.local` accordingly.
