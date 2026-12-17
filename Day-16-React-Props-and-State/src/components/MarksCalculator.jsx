import { useState } from "react";

export default function MarksCalculator() {
  const [m1, setM1] = useState(80);
  const [m2, setM2] = useState(75);
  const [m3, setM3] = useState(85);

  const n1 = Number(m1) || 0;
  const n2 = Number(m2) || 0;
  const n3 = Number(m3) || 0;
  const total = n1 + n2 + n3;
  const average = (total / 3).toFixed(2);
  const passed = average >= 50 && n1 >= 35 && n2 >= 35 && n3 >= 35;

  return (
    <section style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "12px" }}>
      <h2>Marks Calculator</h2>
      <input type="number" value={m1} onChange={(e) => setM1(e.target.value)} placeholder="Subject 1" />
      <input type="number" value={m2} onChange={(e) => setM2(e.target.value)} placeholder="Subject 2" style={{ marginLeft: "6px" }} />
      <input type="number" value={m3} onChange={(e) => setM3(e.target.value)} placeholder="Subject 3" style={{ marginLeft: "6px" }} />
      <p>Total: <strong>{total}</strong> | Average: <strong>{average}</strong> | Status: <strong>{passed ? "Pass" : "Fail"}</strong></p>
    </section>
  );
}
