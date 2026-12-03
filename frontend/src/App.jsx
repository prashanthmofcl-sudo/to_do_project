// src/App.jsx
import { useState, useEffect } from 'react';
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} from './services/taskService';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';
function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Fetch all tasks on mount
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await getAllTasks();
        setTasks(response.data.data);
      } catch (err) {
        setError('Failed to load tasks. Is the backend running?');
      } finally {
        setLoading(false);
      }
    }
    fetchTasks();
  }, []);
  // Create a new task
  async function handleCreateTask(taskData) {
    const response = await createTask(taskData);
    setTasks([response.data.data, ...tasks]); // Add to top of list
  }
  // Toggle completed status
  async function handleToggle(id, currentStatus) {
    const response = await updateTask(id, { completed: !currentStatus });
    setTasks(
      tasks.map((task) =>
        task._id === id ? response.data.data : task
      )
    );
  }
  // Update a task
  async function handleUpdate(id, updatedData) {
    const response = await updateTask(id, updatedData);
    setTasks(
      tasks.map((task) =>
        task._id === id ? response.data.data : task
      )
    );
  }
  // Delete a task
  async function handleDelete(id) {
    await deleteTask(id);
    setTasks(tasks.filter((task) => task._id !== id));
  }
  if (loading) return <p className="loading">Loading tasks...</p>;
  return (
    <div className="app">
      <h1>To-Do App</h1>
      {error && <p className="error">{error}</p>}
      <TaskForm onTaskCreated={handleCreateTask} />
      <div className="task-summary">
        <p>
          {tasks.filter((t) => t.completed).length} of {tasks.length} tasks completed
          </p>
</div>
<TaskList
tasks={tasks}
onToggle={handleToggle}
onDelete={handleDelete}
onUpdate={handleUpdate}
/>
</div>
);
}
export default App;