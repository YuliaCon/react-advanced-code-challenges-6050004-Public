import { useState, useEffect } from 'react';

const Counter = ({ count, setCount }) => {
  useEffect(() => {
    console.log('Counter component mounted or updated');
    return () => {
      console.log('Counter component unmounted');
    };
  }, []);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
};


function App() {
  const [count, setCount] = useState(0);
  console.log('Main App component mounted or updated');
  return (<Counter count={count} setCount={setCount} />);
}

export default App;