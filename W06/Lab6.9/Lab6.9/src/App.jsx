import { useState } from 'react';
import './App.css';
function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('todo_data');
    return saved ? JSON.parse(saved) : [];
  });
  const deleteItem = (id) => {
    // Use .filter() to remove the item
    const filteredItems = items.filter((item) => item.id !== id);
    // Update state
    setItems(filteredItems);
    // Update localStorage
    localStorage.setItem('todo_data', JSON.stringify(filteredItems));
  };
  return (
    <div>
      {items.map((item) => (
        <div key={item.id}>
          <span>{item.text}</span>
          <button onClick={() => deleteItem(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;