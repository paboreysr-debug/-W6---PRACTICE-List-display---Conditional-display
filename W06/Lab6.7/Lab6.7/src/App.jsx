import { useState } from 'react';
import './App.css';

function App() {
  const [list, setList] = useState([]); // This should come from Local Storage
  const [searchTerm, setSearchTerm] = useState("");

  // Create filteredList before mapping
  const filteredList = list.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>Search Tasks</h1>

      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div>
        {filteredList.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );
}

export default App;