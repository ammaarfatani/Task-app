import mongoose from "mongoose";
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";
import { Task } from "./models/task.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskdb";

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

   
    await Task.deleteMany({});
    console.log("Old tasks cleared");

   
    const statuses = ["todo", "doing", "done"];
    const tasks = Array.from({ length: 50 }, () => ({
      title: faker.hacker.phrase(),
      status: faker.helpers.arrayElement(statuses),
      priority: faker.number.int({ min: 1, max: 5 }),
      createdAt: faker.date.recent({ days: 30 }), 
    }));

    await Task.insertMany(tasks);
    console.log("Inserted 50 fake tasks");

    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
