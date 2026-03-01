import { useState } from 'react';
import TaskForm from './TaskForm';
import './App.css';
function App() {
  const [tasks, setTasks] = useState([]);
  const handleAdd = (newTask) => {
    setTasks([...tasks, newTask]);
  };
  return (
    <div>
      <h1>Task List</h1>
      <TaskForm onAdd={handleAdd} />
      {tasks.map((task) => (
        <p key={task.id}>{task.text}</p>
      ))}
    </div>
  );
}
export default App;