import { useState, useEffect, memo } from 'react';
import { styles, navLinks } from "./dashboardConfig"


const ToolBar = memo(function ToolBar({ count, time }) {
  return (<div style={styles.toolbar}>
    <strong>📈 Dashboard</strong>
    <div>
      <span style={{ marginRight: '20px' }}>🕒 {time}</span>
      <span>⏳ Countdown: {count}s</span>
    </div>
  </div>)
})


const Sidebar = memo(function Sidebar({ count, time }) {
  return (<div style={styles.sidebar}>
    <nav>
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {navLinks.map((link, index) => (
          <li key={index}>
            <a href={link.href} style={{ color: '#ccc', textDecoration: 'none' }}>
              {link.icon} {link.label}
            </a>
          </li>
        ))}
      </ul>

    </nav>
  </div>)
})

const ItemList = memo(function ItemList({ items }) {
  return (
    <div style={styles.card}>
      <h3>📝 Todo</h3>
      <ul style={{ paddingLeft: '20px', height: '80px', overflowY: 'auto' }}>
        {items.map((item, index) => (
          <li key={index} style={{ marginBottom: '5px' }}>{item}</li>
        ))}
      </ul>
    </div>
  )
})

function App() {
  const [message, setMessage] = useState('');
  const [items, setItems] = useState(['Learn React', 'Build Dashboard', 'Optimize Performance']);
  const [count, setCount] = useState(60);
  const [time, setTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count > 0) {
      const countdown = setInterval(() => {
        setCount(c => c - 1);
      }, 1000);
      return () => clearInterval(countdown);
    }
  }, [count]);

  const addItem = () => {
    if (message.trim()) {
      setItems(prev => [...prev, message.trim()]);
      setMessage('');
    }
  };

  return (
    <>
      <ToolBar count={count} time={time} />
      <Sidebar />
      <div style={styles.content}>
        <div style={styles.inputGroup}>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Add a task..."
            style={styles.input}
          />
          <button style={styles.button} onClick={addItem}>Add</button>
        </div>
        <ItemList items={items} />
      </div>
    </>
  );
}

export default App;
