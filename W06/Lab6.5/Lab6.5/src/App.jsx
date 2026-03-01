import { useState } from 'react';
import './App.css';
function App() {
  const [tasks, setTasks] = useState(() => {
    // Task: Check localStorage for 'todo_data'
    const saved = localStorage.getItem('todo_data');
    // Task: Remember to use JSON.parse() safely!
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.log("Error parsing localStorage:", error); // use error
      return [];
    }
  });
  return (
    <div style={{ padding: '20px' }}>
      <h1>Task List</h1>
      {tasks.map((task, index) => (
        <p key={index}>{task.text || task}</p>
      ))}
      {tasks.length === 0 && <p>No messages found</p>}
    </div>
  );
}
export default App;