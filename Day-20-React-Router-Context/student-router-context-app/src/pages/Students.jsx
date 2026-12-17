const STUDENTS = [
  { id: 101, name: "Aarav Rao", dept: "CSE", marks: 91 },
  { id: 102, name: "Diya Nair", dept: "ECE", marks: 87 },
  { id: 103, name: "Karthik Reddy", dept: "IT", marks: 78 }
];

export default function Students() {
  return (
    <section>
      <h2>Students</h2>
      <ul>
        {STUDENTS.map((s) => (
          <li key={s.id}>{s.id} - {s.name} ({s.dept}) | Marks: {s.marks}</li>
        ))}
      </ul>
    </section>
  );
}
