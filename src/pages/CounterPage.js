import { useState } from 'react';


// Simple counter with increment and reset
export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <h2 style={{ color: '#135ab8', marginBottom: '1rem' }}>Button Click Counter</h2>
      <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1a873b' }}>{count}</p>
      <button className="btn" onClick={() => setCount(count + 1)} style={{ marginRight: '1rem' }}>
        Click me!
      </button>
      <button className="btn" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}
