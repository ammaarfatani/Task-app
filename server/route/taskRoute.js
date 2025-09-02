import express from "express";
import mongoose from "mongoose";
import { Task } from "../models/task.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    let { limit = 10, cursor, status } = req.query;

    limit = parseInt(limit, 10);
    if (isNaN(limit) || limit <= 0 || limit > 50) {
      return res.status(400).json({ error: "limit must be 1-50" });
    }

    const allowedStatus = ["todo", "doing", "done"];
    if (status && !allowedStatus.includes(status)) {
      return res.status(400).json({ error: "invalid status" });
    }

    const filter = {};
    if (status) filter.status = status;

    if (cursor) {
      if (!mongoose.Types.ObjectId.isValid(cursor)) {
        return res.status(400).json({ error: "invalid cursor" });
      }
      filter._id = { $lt: new mongoose.Types.ObjectId(cursor) };
    }

    const items = await Task.find(filter)
      .sort({ _id: -1 })
      .limit(limit + 1)
      .select("title status priority createdAt")
      .lean();

    let nextCursor = null;
    if (items.length > limit) {
      nextCursor = items[limit - 1]._id.toString();
      items.pop();
    }

    res.json({ items, nextCursor });
  } catch (err) {
    next(err);
  }
});

export default router;
