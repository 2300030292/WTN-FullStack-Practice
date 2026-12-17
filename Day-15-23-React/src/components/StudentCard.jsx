export default function StudentCard({ student, onDelete }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12, marginBottom: 8 }}>
      <h3>{student.studentName} (ID: {student.studentId})</h3>
      <p>Dept: {student.department} | Email: {student.email} | Marks: {student.marks}</p>
      {onDelete && <button onClick={() => onDelete(student.studentId)}>Delete</button>}
    </div>
  );
}
