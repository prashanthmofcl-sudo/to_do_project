// src/services/taskService.js
import axios from 'axios';
const API_URL = 'http://localhost:5000/api/tasks';
// Get all tasks
export const getAllTasks = () => axios.get(API_URL);
// Get one task
export const getTaskById = (id) => axios.get(`${API_URL}/${id}`);
// Create a task
export const createTask = (taskData) => axios.post(API_URL, taskData);
// Update a task (title, description, or completed)
export const updateTask = (id, taskData) =>
axios.put(`${API_URL}/${id}`, taskData);
// Delete a task
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);