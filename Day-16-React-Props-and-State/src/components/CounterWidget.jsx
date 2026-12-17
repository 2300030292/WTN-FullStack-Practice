import { useState } from "react";

export default function CounterWidget() {
  const [count, setCount] = useState(0);

  return (
    <section style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "12px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
      <button onClick={() => setCount((c) => Math.max(0, c - 1))} style={{ marginLeft: "6px" }}>-1</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: "6px" }}>Reset</button>
    </section>
  );
}
