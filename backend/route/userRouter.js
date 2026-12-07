import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import { validateUser } from "../middleware/valideSchema.js";
import {
  registerUser,
  loginUser,
  logoutUser,
  getMe,
  getUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} from "../controller/userController.js";

const userRouter = express.Router();

userRouter.post("/register", validateUser, registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/logout", logoutUser);
userRouter.get("/me", authMiddleware, getMe);

userRouter.get("/", authMiddleware, roleMiddleware("admin"), getUsers);
userRouter.post("/", authMiddleware, roleMiddleware("admin"), validateUser, createUser);
userRouter.get("/:id", authMiddleware, roleMiddleware("admin", "member"), getUserById);
userRouter.put("/:id", authMiddleware, roleMiddleware("admin", "member"), updateUser);
userRouter.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteUser);

export default userRouter;
