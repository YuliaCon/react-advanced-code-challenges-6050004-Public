import { useState } from 'react';

function Dashboard({ children }) {
  useEffect(() => {
    console.log('🔁 Dashboard re-rendered');
  }, [])
  return (
    <div>
      {children}
    </div>
  );
}

function Counter({ count, setCount }) {
  useEffect(() => {
    console.log('🔁 Counter re-rendered');
  }, [])
  return (
    <button onClick={() => setCount(count + 1)}>Count: {count}</button>
  );
}

function App() {
  const [message, setMessage] = useState('');
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('🔁 App re-rendered');
  }, [])
  // 🔁 Changing message re-renders everything — even the Counter unnecessarily
  return (
    <div>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message"
      />
      <Dashboard>
        <Counter count={count} setCount={setCount} />
      </Dashboard>
    </div>
  );
}


export default App