# Freelance Gig Management System

A full-stack web application for managing freelance projects. Users can register, log in securely, create gigs, view gigs, update their own gigs, delete their own gigs, and track project status.

## Features

- User registration and login
- JWT authentication
- Password hashing with bcrypt
- Protected gig creation, update, and delete routes
- Users can modify/delete only their own gigs
- Create, read, update, and delete gigs
- Project status tracking
- Input validation
- Logger middleware
- Global error handling
- Responsive HTML/CSS/JavaScript frontend
- REST API
- JSON file storage

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript ES6+
- Fetch API
- Async/Await

### Backend
- Node.js
- Express.js
- CORS
- dotenv

### Authentication
- JSON Web Token (JWT)
- bcrypt

### Storage
- JSON files (`data/users.json`, `data/gigs.json`)

## Project Structure

```text
freelance-gig-management-system/
├── controllers/
├── models/
├── routes/
├── middleware/
├── validators/
├── data/
├── public/
│   ├── css/
│   ├── js/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── addGig.html
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/abhikumar19999999-maker/freelance-gig-management-system.git
cd freelance-gig-management-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
JWT_SECRET=replace_this_with_a_long_random_secret
```

Never commit the real `.env` file to GitHub.

### 4. Start the server

```bash
npm start
```

Open:

```text
http://localhost:5000
```

## API Endpoints

### Authentication

| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |

### Gigs

| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/gigs` | No |
| GET | `/api/gigs/:id` | No |
| POST | `/api/gigs` | JWT |
| PUT | `/api/gigs/:id` | JWT + Owner |
| DELETE | `/api/gigs/:id` | JWT + Owner |

For protected routes, send:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Example Gig

```json
{
  "title": "Website Development",
  "clientName": "ABC Company",
  "budget": 25000,
  "status": "In Progress"
}
```

Allowed statuses:

- Pending
- In Progress
- Completed

## GitHub Repository

https://github.com/abhikumar19999999-maker/freelance-gig-management-system

## Author

**Abhi Kumar**

Full Stack Web Development Project

## License

Educational project developed as part of a Full Stack Web Development training program.
