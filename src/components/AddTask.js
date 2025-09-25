import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/tasksSlice';

const AddTask = () => {
  const [desc, setDesc] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (desc.trim() === '') return;
    dispatch(addTask(desc));
    setDesc('');
  };

  return (
    <div className="add-task d-flex justify-content-center mb-4 gap-2">
      <input 
        value={desc} 
        onChange={(e) => setDesc(e.target.value)} 
        placeholder="Add a new task" 
        className="form-control w-50"
      />
      <button onClick={handleAdd} className="btn btn-primary">Add</button>
    </div>
  );
};

export default AddTask;
