import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import errorHandler from "./middleware/errorHandler.js";
import donationRouter from "./route/donationRouter.js";
import userRouter from "./route/userRouter.js";
import taskRouter from "./route/taskRouter.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5000"],
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(helmet({ contentSecurityPolicy: false }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, status: "ok" });
});

app.use("/api/donations", donationRouter);
app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);

const distPath = path.join(__dirname, "../frontend/dist");
const indexHtmlPath = path.join(distPath, "index.html");

if (fs.existsSync(indexHtmlPath)) {
  app.use(express.static(distPath));
  app.get("/{*splat}", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(indexHtmlPath);
  });
} else {
  app.get("/", (req, res) => {
    res.status(200).json({ success: true, message: "Backend API is running" });
  });
}

app.use(errorHandler);

export default app;
