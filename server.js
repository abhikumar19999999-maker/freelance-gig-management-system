import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import gigRoutes from "./routes/gigRoutes.js";

import loggerMiddleware from "./middleware/loggerMiddleware.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

const PORT = process.env.PORT || 5000;

// ES Module __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===============================
// MIDDLEWARE
// ===============================

app.use(
    cors({
        origin: [
            "http://localhost:5000",
            "http://localhost:3000",
            "http://127.0.0.1:5500",
            "https://freelance-gig-management-system.vercel.app"
        ],
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        credentials: true
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(loggerMiddleware);

// ===============================
// STATIC FILES
// ===============================

app.use(express.static(path.join(__dirname, "public")));

// ===============================
// API ROUTES
// ===============================

app.use("/api/auth", authRoutes);
app.use("/api/gigs", gigRoutes);

// ===============================
// TEST API
// ===============================

app.get("/api", (req, res) => {
    res.json({
        success: true,
        message: "Freelance Gig Management API is running"
    });
});

// ===============================
// HOME
// ===============================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ===============================
// 404
// ===============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found",
        path: req.originalUrl
    });
});

// ===============================
// ERROR HANDLER
// ===============================

app.use(errorMiddleware);

// ===============================
// START SERVER
// ===============================

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
