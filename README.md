# Freelance Gig Management System

A Full Stack Web Development Project built using **HTML, CSS, JavaScript, Node.js, Express.js, JWT Authentication, and JSON File Storage**. This application enables freelancers to securely manage their gigs by creating, viewing, updating, and deleting projects through a modern web interface.

---

# Project Description

The **Freelance Gig Management System** is a web application that helps freelancers organize and manage their client projects efficiently. Users can register, log in securely, and perform CRUD (Create, Read, Update, Delete) operations on freelance gigs.

The project follows the **MVC (Model-View-Controller)** architecture and demonstrates concepts such as authentication, middleware, validation, REST APIs, asynchronous JavaScript, and responsive frontend development.

---

# Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes

## Gig Management
- Create New Gig
- View All Gigs
- View Single Gig
- Update Existing Gig
- Delete Gig
- Track Project Status

## Validation
- User Input Validation
- Gig Validation
- Error Messages

## Middleware
- Logger Middleware
- Authentication Middleware
- Global Error Handling Middleware

## Frontend
- Responsive UI
- ES6 Modules
- Fetch API
- Async/Await
- Dynamic DOM Manipulation

---

# Technology Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6+)

## Backend

- Node.js
- Express.js

## Authentication

- JWT (JSON Web Token)
- bcrypt

## Database

- JSON File Storage

## Development Tools

- VS Code
- Git
- GitHub
- Thunder Client
- Postman

---

# Installation Steps

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/freelance-gig-management-system.git
```

## 2. Move into the Project Folder

```bash
cd freelance-gig-management-system
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Start the Server

```bash
npm start
```

or

```bash
node server.js
```

## 5. Open the Application

```
http://localhost:5000
```

---

# API Endpoints

## Authentication APIs

### Register User

```
POST /api/auth/register
```

### Login User

```
POST /api/auth/login
```

---

## Gig APIs

### Get All Gigs

```
GET /api/gigs
```

### Get Single Gig

```
GET /api/gigs/:id
```

### Create Gig

```
POST /api/gigs
```

### Update Gig

```
PUT /api/gigs/:id
```

### Delete Gig

```
DELETE /api/gigs/:id
```

---

# Folder Structure

```
freelance-gig-management-system/

├── controllers/
│   ├── authController.js
│   └── gigController.js
│
├── models/
│   ├── User.js
│   └── Gig.js
│
├── routes/
│   ├── authRoutes.js
│   └── gigRoutes.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── loggerMiddleware.js
│   └── errorMiddleware.js
│
├── validators/
│   ├── authValidator.js
│   └── gigValidator.js
│
├── data/
│   ├── users.json
│   └── gigs.json
│
├── public/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── gig.js
│   │   └── main.js
│   │
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   └── addGig.html
│
├── server.js
├── package.json
└── README.md
```

---

# GitHub Repository Link

Replace the following link with your own GitHub repository after uploading the project.

```
https://github.com/your-username/freelance-gig-management-system
```

---

# Future Enhancements

- Dashboard Analytics
- Search Gigs
- Filter by Status
- Sort by Budget
- User Profile
- Dark Mode
- Email Notifications
- Responsive Admin Dashboard
- Charts using Chart.js
- Pagination

---

# Author

**Abhi Kumar**

Full Stack Web Development Project

---

# License

This project is developed for educational purposes as part of the **Full Stack Web Development Training Program**.
