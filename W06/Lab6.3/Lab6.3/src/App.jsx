import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([]);
  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Inbox</h1>

      {items.length === 0 ? (
        <p className="text-gray-500 mt-2">No messages found</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {items.map((item, index) => (
            <li key={index} className="p-2 border rounded">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App