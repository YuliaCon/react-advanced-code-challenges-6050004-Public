import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  // 🔁 Changing message re-renders everything — even the Counter unnecessarily
  return (
    <div>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
      />
      <Dashboard count={count} setCount={setCount} />
    </div>
  );
}

function Dashboard({ count, setCount }) {
  console.log('🔁 Dashboard re-rendered');
  return (
    <div>
      <h2>Dashboard</h2>
      <Counter count={count} setCount={setCount} />
    </div>
  );
}



function Counter({ count, setCount }) {
  console.log('🔁 Counter re-rendered');
  return (
    <button onClick={() => setCount(count + 1)}>Count: {count}</button>
  );
}

export default App