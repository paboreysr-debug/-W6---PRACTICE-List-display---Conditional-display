import './App.css';

const AlertBox = ({ type, message }) => {
  return <div className={`p-4 rounded-lg ${type === 'error' ? 'bg-red-100 text-red-800' 
  : 'bg-green-100 text-green-800'}`}>{message}</div>;
};

function App() {
  return (
    <div className="p-4">
      <AlertBox type="error" message="This is an error message!" />
      <AlertBox type="success" message="This is a success message!" />
    </div>
  );
}
export default App
