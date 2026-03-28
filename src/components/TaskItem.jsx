import React, { useState } from 'react';

function TaskItem({ task, onDelete, onToggleComplete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleSaveEdit = () => {
    if (editValue.trim() && editValue.trim() !== task.title) {
      onUpdate(task.id, editValue);
    }
    setIsEditing(false);
    setEditValue(task.title);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditValue(task.title);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className="task-checkbox"
        />
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSaveEdit}
            autoFocus
            className="task-edit-input"
          />
        ) : (
          <span
            className="task-text"
            onDoubleClick={() => setIsEditing(true)}
          >
            {task.title}
          </span>
        )}
      </div>

      <div className="task-meta">
        <span className="task-date">{task.createdAt}</span>
      </div>

      <div className="task-actions">
        {!isEditing && (
          <>
            <button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
              title="Edit task"
            >
              ✎
            </button>
            <button
              className="delete-btn"
              onClick={() => onDelete(task.id)}
              title="Delete task"
            >
              ✕
            </button>
          </>
        )}
        {isEditing && (
          <>
            <button
              className="save-btn"
              onClick={handleSaveEdit}
              title="Save changes"
            >
              ✓
            </button>
            <button
              className="cancel-btn"
              onClick={handleCancelEdit}
              title="Cancel editing"
            >
              ✕
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TaskItem;
