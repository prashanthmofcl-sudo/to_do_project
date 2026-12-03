// controllers/taskController.js
const mongoose = require('mongoose');
const Task = require('../models/Task');
// GET /api/tasks — Get all tasks
async function getAllTasks(req, res, next) {
try {
const tasks = await Task.find().sort({ createdAt: -1 }); // Newest first
res.status(200).json({
success: true,
count: tasks.length,
data: tasks,
});
} catch (error) {
next(error);
}
}
// GET /api/tasks/:id — Get one task
async function getTaskById(req, res, next) {
   try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
}
// POST /api/tasks — Create a task
async function createTask(req, res, next) {
  try {
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
    });
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
       }
    next(error);
  }
}
// PUT /api/tasks/:id — Update a task
async function updateTask(req, res, next) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', '),
      });
    }
    next(error);
  }
  }
// DELETE /api/tasks/:id — Delete a task
async function deleteTask(req, res, next) {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID format',
      });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
}
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};