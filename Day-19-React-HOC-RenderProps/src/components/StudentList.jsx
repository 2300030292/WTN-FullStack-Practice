import withLogger from "./withLogger";

function BaseStudentList({ students }) {
  return (
    <section style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h3>Students</h3>
      <ul>
        {students.map((s) => (
          <li key={s.id}>
            {s.name} ({s.dept}) - {s.marks}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default withLogger(BaseStudentList, "StudentList");
