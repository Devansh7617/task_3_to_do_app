// server.js
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ---- Connect to MongoDB Atlas ----
// Put your connection string in a .env file as MONGO_URI=your_mongodb_url
const MONGO_URI = process.env.MONGO_URI || "your_mongodb_url";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// ---- Schema & Model ----
const taskSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const Task = mongoose.model("Task", taskSchema);

// ---- Routes ----

// Root route (just to check server is alive)
app.get("/", (req, res) => {
  res.send("MERN To-Do backend is running 🚀");
});

// CREATE - Add a new task
app.post("/add", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Task text cannot be empty" });
    }
    const newTask = new Task({ text });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while adding task" });
  }
});

// READ - Get all tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while fetching tasks" });
  }
});

// UPDATE - Edit task text and/or toggle completed status
app.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;

    // Build update object with only the fields that were actually sent
    const updateFields = {};
    if (text !== undefined) {
      if (!text.trim()) {
        return res.status(400).json({ error: "Task text cannot be empty" });
      }
      updateFields.text = text;
    }
    if (completed !== undefined) {
      updateFields.completed = completed;
    }

    const updatedTask = await Task.findByIdAndUpdate(id, updateFields, {
      new: true, // return the updated document
    });

    if (!updatedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(updatedTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while updating task" });
  }
});

// DELETE - Remove a task by ID
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully", task: deletedTask });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while deleting task" });
  }
});

// ---- Start server ----
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
