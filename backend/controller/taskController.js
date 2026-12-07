import Task from "../model/Task.js";
import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().populate("userId", "name email");
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    let attachmentUrl = "";
    let attachmentPublicId = "";

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer, "task-attachments");
      attachmentUrl = uploadResult.secure_url;
      attachmentPublicId = uploadResult.public_id;
    }

    const assignedUserId = req.body.userId || req.user?.id;
    const created = await Task.create({
      title: req.body.title,
      description: req.body.description || "",
      status: req.body.status || "Pending",
      ...(assignedUserId && { userId: assignedUserId }),
      attachmentUrl,
      attachmentPublicId,
    });

    const task = await Task.findById(created._id).populate("userId", "name email");
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id).populate("userId", "name email");
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const updates = {};
    if (typeof req.body.title === "string" && req.body.title.trim()) {
      updates.title = req.body.title.trim();
    }
    if (typeof req.body.description === "string") {
      updates.description = req.body.description.trim();
    }
    if (["Pending", "In Progress", "Completed"].includes(req.body.status)) {
      updates.status = req.body.status;
    }
    if (req.body.userId) {
      updates.userId = req.body.userId;
    }
    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer, "task-attachments");
      updates.attachmentUrl = uploadResult.secure_url;
      updates.attachmentPublicId = uploadResult.public_id;
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate("userId", "name email");
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (task.attachmentPublicId) {
      await cloudinary.uploader.destroy(task.attachmentPublicId).catch(() => {});
    }

    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
};
