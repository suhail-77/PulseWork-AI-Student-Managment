import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import upload from "../middleware/upload.js";
import { validateTask } from "../middleware/valideSchema.js";
import { summarizeTasks } from "../controller/aiController.js";
import {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controller/taskController.js";

const taskRouter = express.Router();

// AI Task Auto-Summarizer (RBAC + rate-limited Gemini proxy)
taskRouter.post(
  "/ai/summarize",
  authMiddleware,
  roleMiddleware("admin", "member"),
  aiRateLimiter,
  summarizeTasks
);

taskRouter.get("/", authMiddleware, roleMiddleware("admin", "member"), getTasks);
taskRouter.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("attachment"),
  validateTask,
  createTask
);
taskRouter.get("/:id", authMiddleware, roleMiddleware("admin", "member"), getTaskById);
taskRouter.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "member"),
  upload.single("attachment"),
  updateTask
);
taskRouter.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteTask);

export default taskRouter;
