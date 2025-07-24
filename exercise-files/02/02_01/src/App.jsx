import { useState, useEffect } from 'react';

function CountdownBroken() {
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);
  }, [timeLeft]);

  return <h1>Time Left: {timeLeft}</h1>;
}


function App() {
  return <CountdownBroken />
}

export default App;
