// src/components/TaskForm.jsx
import { useState } from 'react';
function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await onTaskCreated({ title, description });
      setTitle('');        // Clear form on success
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>Add New Task</h2>
      {error && <p className="error">{error}</p>}
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          required
          />
</div>
<div className="form-group">
<label htmlFor="description">Description</label>
<textarea
id="description"
value={description}
onChange={(e) => setDescription(e.target.value)}
placeholder="Add details (optional)"
rows={3}
/>
</div>

<button type="submit" disabled={isSubmitting}>
{isSubmitting ? 'Adding...' : 'Add Task'}
</button>
</form>
);
}
export default TaskForm;