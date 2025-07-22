import React, { useState, useEffect } from 'react';

const Counter = ({ count, increment }) => {
  useEffect(() => {
    console.log('🔁 Counter rendered');
  });

  return (
    <button onClick={increment}>
      Count: {count}
    </button>
  );
};

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  console.log('🔁 App rendered');

  return (<Counter count={count} increment={increment} />);
}

export default App;
