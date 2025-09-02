import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    status: { type: String, enum: ["todo", "doing", "done"], default: "todo" },
    priority: { type: Number, default: 0 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

taskSchema.index({ createdAt: -1, status: 1 });

export const Task = mongoose.model("Task", taskSchema);
