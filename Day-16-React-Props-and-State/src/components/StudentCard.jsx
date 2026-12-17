export default function StudentCard({ studentId, studentName, department, marks }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "8px" }}>
      <h3>{studentName} (ID: {studentId})</h3>
      <p>Department: {department} | Marks: {marks}</p>
    </div>
  );
}
