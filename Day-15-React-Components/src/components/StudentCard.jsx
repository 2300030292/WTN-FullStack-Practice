export default function StudentCard({ student, onSelect }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "8px" }}>
      <h3>{student.studentName} (ID: {student.studentId})</h3>
      <p>Department: {student.department} | Marks: {student.marks}</p>
      <button onClick={() => onSelect(student)}>View Details</button>
    </div>
  );
}
