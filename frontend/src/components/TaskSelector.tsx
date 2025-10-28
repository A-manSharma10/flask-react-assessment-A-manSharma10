import React from 'react';
import { Task } from '../types';

interface TaskSelectorProps {
  tasks: Task[];
  selectedTaskId: number | null;
  onTaskSelect: (taskId: number) => void;
  loading: boolean;
}

const TaskSelector: React.FC<TaskSelectorProps> = ({ 
  tasks, 
  selectedTaskId, 
  onTaskSelect, 
  loading 
}) => {
  return (
    <div className="task-selector">
      <h2>Select a Task</h2>
      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`task-item ${selectedTaskId === task.id ? 'selected' : ''}`}
              onClick={() => onTaskSelect(task.id)}
            >
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <div className="task-meta">
                <span>Comments: {task.comment_count}</span>
                <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskSelector;