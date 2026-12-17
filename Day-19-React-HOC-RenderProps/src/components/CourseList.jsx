import withLogger from "./withLogger";

function BaseCourseList({ courses }) {
  return (
    <section style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
      <h3>Courses</h3>
      <ul>
        {courses.map((c) => (
          <li key={c.code}>
            {c.code}: {c.title} ({c.credits} credits)
          </li>
        ))}
      </ul>
    </section>
  );
}

export default withLogger(BaseCourseList, "CourseList");
