# Freelance Gig Management System

A deployment-ready full-stack web application for managing freelance projects. Users can register, log in securely, create gigs, view gigs, update their own gigs, delete their own gigs, and track project status.

## Features

- User registration and login
- JWT authentication with bcrypt password hashing
- Protected create/update/delete operations
- Owner-only update and delete authorization
- CRUD REST API
- Strict input validation
- Responsive HTML/CSS/JavaScript frontend
- Fetch API and async/await
- Global error handling and request logging
- JSON file storage for simple educational deployment
- Health endpoint for deployment monitoring

## Technology Stack

- Frontend: HTML5, CSS3, JavaScript ES6+
- Backend: Node.js 20+, Express.js
- Authentication: JWT + bcrypt
- Storage: JSON files

## Local Setup

```bash
git clone https://github.com/abhikumar19999999-maker/freelance-gig-management-system.git
cd freelance-gig-management-system
npm install
```

Create `.env`:

```env
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
```

Run:

```bash
npm start
```

Open `http://localhost:5000`.

## Deployment

This project is designed for a traditional Node.js host such as Render, Railway, or another service that runs `npm start` continuously.

Set these environment variables in the hosting dashboard:

```text
JWT_SECRET=<strong-random-secret>
PORT=<provided-by-platform-if-required>
```

The application listens on `0.0.0.0` and uses the platform `PORT` value.

### Important storage note

The application uses local JSON files. This is suitable for an educational/single-server deployment, but many cloud platforms use ephemeral filesystems. For production-scale deployment, replace the JSON models with PostgreSQL, MongoDB, or another persistent database. Do not use a serverless platform with ephemeral storage if you need data to survive restarts/deploys.

## API Endpoints

| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api` | No |
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/gigs` | No |
| GET | `/api/gigs/:id` | No |
| POST | `/api/gigs` | JWT |
| PUT | `/api/gigs/:id` | JWT + Owner |
| DELETE | `/api/gigs/:id` | JWT + Owner |

Protected requests use:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Allowed Gig Statuses

- Pending
- In Progress
- Completed

## GitHub

https://github.com/abhikumar19999999-maker/freelance-gig-management-system

## Author

**Abhi Kumar**

Full Stack Web Development Project
