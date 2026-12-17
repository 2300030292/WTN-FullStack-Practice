import StudentCard from "./StudentCard";

export default function StudentList({ students, onSelect }) {
  return (
    <section>
      <h2>Student List ({students.length})</h2>
      {students.map((s) => (
        <StudentCard key={s.studentId} student={s} onSelect={onSelect} />
      ))}
    </section>
  );
}
