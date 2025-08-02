import React, { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);
  const step = 5;

  return (
    <div className="counter-container">
      <h1>React Counter App</h1>
      <div className="counter-value">{count}</div>
      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(count - 1)}>-1</button>
        <button onClick={() => setCount(count + step)}>+{step}</button>
        <button onClick={() => setCount(count - step)}>-{step}</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;
