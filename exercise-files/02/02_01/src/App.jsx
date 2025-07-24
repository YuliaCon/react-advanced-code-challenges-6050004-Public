import React, { useState, useEffect } from 'react';

function CountdownBroken() {
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    if (timeLeft > 0) {
      setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    }
  }, [timeLeft]);

  return <h1>Time Left: {timeLeft}</h1>;
}


function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1); // Infinite loop!
  }, [count]);

  return <CountdownBroken />
}

export default App;
