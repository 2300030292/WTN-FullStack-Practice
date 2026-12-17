const COURSES = [
  { code: "CS301", title: "Spring Boot & Microservices" },
  { code: "CS302", title: "React Router & Context API" }
];

export default function Courses() {
  return (
    <section>
      <h2>Courses</h2>
      <ul>
        {COURSES.map((c) => (
          <li key={c.code}>{c.code}: {c.title}</li>
        ))}
      </ul>
    </section>
  );
}
