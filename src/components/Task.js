import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/tasksSlice';

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [desc, setDesc] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: desc }));
    setIsEditing(false);
  };

  return (
    <div className="task-card d-flex justify-content-between align-items-center p-3 mb-2 rounded shadow-sm bg-white">
      <div className="d-flex align-items-center">
        <input 
          type="checkbox" 
          checked={task.isDone} 
          onChange={() => dispatch(toggleTask(task.id))} 
        />
        {isEditing ? (
          <input value={desc} onChange={(e) => setDesc(e.target.value)} className="form-control ms-2" />
        ) : (
          <span className={`task-desc ms-2 ${task.isDone ? 'done' : ''}`}>{task.description}</span>
        )}
      </div>
      <div className="task-buttons">
        {isEditing ? (
          <button onClick={handleEdit} className="btn btn-success btn-sm">Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="btn btn-warning btn-sm">Edit</button>
        )}
      </div>
    </div>
  );
};

export default Task;
