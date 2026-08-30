# Freelance Gig Management System

A full-stack freelance project management application built with HTML, CSS, JavaScript, Node.js, Express.js, JWT authentication, and JSON file storage.

## Local setup

```bash
git clone https://github.com/abhikumar19999999-maker/freelance-gig-management-system.git
cd freelance-gig-management-system
npm install
```

Create `.env` from `.env.example` and set a strong `JWT_SECRET`:

```env
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
```

Run with:

```bash
npm start
```

Then open `http://localhost:5000`.

## Deploy with Render

This repository includes `render.yaml` for a Node web service.

1. Push/merge the deployment changes to `main`.
2. In Render, choose **New → Blueprint** and connect this repository.
3. Render will install dependencies with `npm install`, start the app with `npm start`, and use `/api/health` as the health check.
4. The Blueprint generates `JWT_SECRET` automatically. Never commit a real secret.
5. The frontend and API are served by the same Express service.

The server listens on `0.0.0.0` and uses the platform-provided `PORT`.

## Storage limitation

Users and gigs are stored in local JSON files. This is acceptable for a simple educational single-instance deployment, but cloud filesystems may be ephemeral. For production use, migrate the models to PostgreSQL, MongoDB, or another persistent database. Avoid serverless deployment when data must survive restarts or deployments.

## Health check

`GET /api/health` returns HTTP 200 while the application is running and is used by the Render configuration.

## API

| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api` | No |
| GET | `/api/health` | No |
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/gigs` | No |
| GET | `/api/gigs/:id` | No |
| POST | `/api/gigs` | JWT |
| PUT | `/api/gigs/:id` | JWT + Owner |
| DELETE | `/api/gigs/:id` | JWT + Owner |

Protected requests use `Authorization: Bearer <JWT_TOKEN>`.

## Security

JWT signing and verification use the `JWT_SECRET` environment variable. The repository ignores `.env` so secrets are not committed.

## Technology

- Node.js 20+
- Express.js
- JWT + bcrypt
- HTML/CSS/JavaScript
- JSON file storage
