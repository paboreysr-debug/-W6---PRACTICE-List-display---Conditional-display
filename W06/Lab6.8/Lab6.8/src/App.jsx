import { useState } from 'react';
import './App.css';
// LAB06.8: Child Component
const TaskItem = ({ data, onToggle }) => {
  // Safety: If data is just a string from an old lab, wrap it
  const taskData = typeof data === 'string' ? { id: Math.random(), text: data, isCompleted: false } : data;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <input 
        type="checkbox" 
        checked={!!taskData.isCompleted} 
        onChange={() => onToggle(taskData.id)} 
      />
      <span style={{ 
        textDecoration: taskData.isCompleted ? 'line-through' : 'none', 
        color: taskData.isCompleted ? '#9ca3af' : 'black' 
      }}>
        {taskData.text}
      </span>
    </div>
  );
};

// LAB06.6: Child Form
const TaskForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    onAdd({ 
      id: Date.now(), 
      text: inputValue, 
      isCompleted: false 
    });

    setInputValue("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a new task..."
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default function App() {
  // LAB06.5: Initializing State
  const [list, setList] = useState(() => {
    try {
      const saved = localStorage.getItem('todo_data');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");

  // LAB06.8: Toggle Logic
  const handleToggle = (id) => {
    const updatedList = list.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    });
    setList(updatedList);
    localStorage.setItem('todo_data', JSON.stringify(updatedList));
  };

  // LAB06.6: Add Logic
  const handleAdd = (newItem) => {
    const updated = [...list, newItem];
    setList(updated);
    localStorage.setItem('todo_data', JSON.stringify(updated));
  };

  // LAB06.7: Filter Logic
  const filteredList = list.filter((item) => {
    const textToSearch = item?.text || item || ""; 
    return textToSearch.toString().toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Task Manager</h1>
      
      <input 
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ display: 'block', marginBottom: '15px', padding: '5px' }}
      />
      <TaskForm onAdd={handleAdd} />  
      <div>
        {filteredList.map((task, index) => (
          <TaskItem 
            key={task.id || index} 
            data={task} 
            onToggle={handleToggle} 
          />
        ))}
      </div>
    </div>
  );
}