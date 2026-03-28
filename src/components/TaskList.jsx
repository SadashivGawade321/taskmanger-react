import React from 'react';
import TaskItem from './TaskItem';

function TaskList({
  tasks,
  onDeleteTask,
  onToggleComplete,
  onUpdateTask,
}) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
          onToggleComplete={onToggleComplete}
          onUpdate={onUpdateTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
