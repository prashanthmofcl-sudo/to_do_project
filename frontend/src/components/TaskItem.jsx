// src/components/TaskItem.jsx
import { useState } from 'react';
function TaskItem({ task, onToggle, onDelete, onUpdate }) {
const [isEditing, setIsEditing] = useState(false);
const [editTitle, setEditTitle] = useState(task.title);
const [editDescription, setEditDescription] = useState(task.description);
async function handleSave() {
await onUpdate(task._id, {
title: editTitle,
description: editDescription,
});
setIsEditing(false);
}
 function handleCancel() {
    setEditTitle(task.title);         // Reset to original
    setEditDescription(task.description);
    setIsEditing(false);
  }
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        // Edit mode
        <div className="task-edit">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            rows={2}
          />
          <div className="task-actions">
            <button onClick={handleSave} className="btn-save">Save</button>
            <button onClick={handleCancel} className="btn
cancel">Cancel</button>
          </div>
        </div>
      ) : (
        // Display mode
        <div className="task-display">
          <div className="task-content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task._id, task.completed)}
            />
            <div>
              <h3 className="task-title">{task.title}</h3>
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
            </div>
          </div>
          <div className="task-actions">
            <button onClick={() => setIsEditing(true)} className="btn-edit">
              Edit
            </button>
            <button onClick={() => onDelete(task._id)} className="btn
delete">
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default TaskItem;