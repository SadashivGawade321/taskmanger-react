import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!input.trim()) {
      setError('Please enter a task title');
      return;
    }

    if (input.trim().length < 3) {
      setError('Task title must be at least 3 characters');
      return;
    }

    onAddTask(input);
    setInput('');
    setError('');
  };

  const handleChange = (e) => {
    setInput(e.target.value);
    if (error) setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={handleChange}
          className={`task-input ${error ? 'error' : ''}`}
        />
        <button type="submit" className="add-btn">
          + Add Task
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
    </form>
  );
}

export default TaskForm;
