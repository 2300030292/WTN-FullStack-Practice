import { useState } from "react";
import StudentCard from "./components/StudentCard";
import CounterWidget from "./components/CounterWidget";
import MarksCalculator from "./components/MarksCalculator";

const STUDENTS = [
  { studentId: 101, studentName: "Aarav Rao", department: "CSE", marks: 91 },
  { studentId: 102, studentName: "Diya Nair", department: "ECE", marks: 87 },
  { studentId: 103, studentName: "Karthik Reddy", department: "IT", marks: 78 },
  { studentId: 104, studentName: "Meera Sharma", department: "CSE", marks: 94 },
  { studentId: 105, studentName: "Rohan Verma", department: "EEE", marks: 82 }
];

export default function App() {
  const [query, setQuery] = useState("");

  const filtered = STUDENTS.filter(
    (s) =>
      s.studentName.toLowerCase().includes(query.toLowerCase()) ||
      s.department.toLowerCase().includes(query.toLowerCase()) ||
      String(s.studentId).includes(query)
  );

  return (
    <div>
      <h1>React Props & State Lab</h1>
      <CounterWidget />
      <MarksCalculator />
      <section>
        <h2>Student Search</h2>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, ID, or dept..."
        />
        {filtered.map((s) => (
          <StudentCard key={s.studentId} {...s} />
        ))}
      </section>
    </div>
  );
}
