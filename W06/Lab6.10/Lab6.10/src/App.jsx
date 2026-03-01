import { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [data, setData] = useState(() => {
    // Initial load from Local Storage
    const saved = localStorage.getItem('my_storage_key');
    return saved ? JSON.parse(saved) : [];
  });
  // Task: Setup a useEffect that watches [data].
  useEffect(() => {
    // Task: When data changes, use JSON.stringify to save to 'my_storage_key'.
    localStorage.setItem('my_storage_key', JSON.stringify(data));
    console.log("Storage synchronized!"); 
  }, [data]); // The dependency array ensures this runs every time 'data' updates
  return (
    <div style={{ padding: '20px', backgroundColor: '#1a1a1a', color: 'white' }}>
      <h1>Automatic Sync</h1>
      <p>Total Items in Storage: {data.length}</p>
      {/* Rest of your UI components */}
    </div>
  );
}
export default App;