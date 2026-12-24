// Replaces ALL tasks with sample data.
import mongoose from "mongoose";
import { connectDB } from "./db.js";
import Task from "./models/Task.js";

await connectDB(process.env.MONGODB_URI);
await Task.deleteMany();
await Task.create([
    { title: "Buy groceries", description: "Milk, eggs, bread", dueDate: "2026-12-28" },
    { title: "Finish REST API assignment", priority: "high", status: "in_progress", dueDate: "2026-12-31" },
    { title: "Book dentist appointment", status: "done" },
]);
console.log("Sample tasks created.");
await mongoose.disconnect();
