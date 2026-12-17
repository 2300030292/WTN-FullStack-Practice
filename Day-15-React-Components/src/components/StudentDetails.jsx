export default function StudentDetails({ student }) {
  if (!student) {
    return <p>Select a student card to view details.</p>;
  }

  return (
    <section style={{ border: "1px solid #888", padding: "12px", marginTop: "12px" }}>
      <h2>Student Details</h2>
      <p><strong>ID:</strong> {student.studentId}</p>
      <p><strong>Name:</strong> {student.studentName}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
    </section>
  );
}
