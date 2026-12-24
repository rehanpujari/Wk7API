import { Schema, model } from "mongoose";

const text = (maxlength, extra = {}) => ({ type: String, trim: true, maxlength, ...extra });
const choice = (values, fallback) => ({ type: String, enum: values, default: fallback });

const schema = new Schema(
    {
        title: text(100, { required: true }),
        description: text(500),
        status: choice(["todo", "in_progress", "done"], "todo"),
        priority: choice(["low", "medium", "high"], "medium"),
        dueDate: Date,
    },
    { timestamps: true, strict: "throw" }, 
);

export default model("Task", schema);
