import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/tasksSlice';

const ListTask = () => {
  const { list, filter } = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const filteredList = list.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'notDone') return !task.isDone;
    return true;
  });

  return (
    <>
      <div className="filters text-center mb-3">
        <button onClick={() => dispatch(setFilter('all'))} className="btn btn-secondary btn-sm me-2">All</button>
        <button onClick={() => dispatch(setFilter('done'))} className="btn btn-success btn-sm me-2">Done</button>
        <button onClick={() => dispatch(setFilter('notDone'))} className="btn btn-danger btn-sm">Not Done</button>
      </div>
      {filteredList.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </>
  );
};

export default ListTask;
