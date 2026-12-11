import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";
import { getDatabaseStatus } from "./config/db.js";

const app = express();
app.use(
    cors({
        origin: [
            process.env.CLIENT_URL,
            "https://pulse-work-ai-student-managment.vercel.app",
            "http://localhost:5173",
            "http://localhost:8080",
            "http://127.0.0.1:8080"
        ].filter(Boolean),
        credentials: true,
    }),
);
//read json data from request body
app.use(express.json());
//read cookies
app.use(cookieParser());
//add security header
app.use(helmet());
app.use("/api/ai", aiRouter);
app.use("/api/students", studentRouter);

//simple api route
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api",
    });
});

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "PulseWork AI Student Management API is running"
    });
});

app.get("/health", (req, res) => {
    const dbStatus = getDatabaseStatus();
    if (!dbStatus.connected) {
        return res.status(503).json({
            success: false,
            message: "backend is running, waiting for MongoDB Atlas",
            database: dbStatus.state,
        });
    }

    res.status(200).json({
        success: true,
        message: "backend is running",
        database: dbStatus.state,
        host: dbStatus.host,
        dbName: dbStatus.dbName,
    });
});

app.use(errorHandler);
export default app;