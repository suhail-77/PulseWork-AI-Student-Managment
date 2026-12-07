import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    attachmentUrl: { type: String, default: "" },
    attachmentPublicId: { type: String, default: "" },
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);
export default Task;
