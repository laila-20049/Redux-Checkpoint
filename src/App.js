import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';

function App() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">My Stylish ToDo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
