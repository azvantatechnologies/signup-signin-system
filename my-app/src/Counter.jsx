import React from 'react';
import { useState } from 'react';

const Counter = ({initialValue, step}) => {
  const [count, setCount] = useState(initialValue);
  const increment = () => {
    setCount(count + step);
  }
  const decrement = () => {
    setCount(count - step);
  }
  const reset = () => {
    setCount(initialValue);
  }
  return (
    <div>
      <h1>Counter</h1>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>reset</button>
    </div>
  );
};

export default Counter;