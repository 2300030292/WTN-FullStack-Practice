import StudentList from "./components/StudentList";
import CourseList from "./components/CourseList";
import DataProvider from "./components/DataProvider";

const STUDENTS = [
  { id: 101, name: "Aarav Rao", dept: "CSE", marks: 91 },
  { id: 102, name: "Diya Nair", dept: "ECE", marks: 87 },
  { id: 103, name: "Karthik Reddy", dept: "IT", marks: 78 }
];

const COURSES = [
  { code: "CS301", title: "Spring Boot & Microservices", credits: 4 },
  { code: "CS302", title: "React & Frontend Engineering", credits: 3 }
];

const HIGHLIGHTS = ["HOC wraps component and injects/logs lifecycle", "Render prop passes data via function child/prop"];

export default function App() {
  return (
    <main>
      <h1>Higher Order Components & Render Props Lab</h1>

      <StudentList students={STUDENTS} />
      <CourseList courses={COURSES} />

      <section style={{ border: "1px solid #888", padding: "10px", marginBottom: "10px" }}>
        <h3>Render Props Example</h3>
        <DataProvider
          items={HIGHLIGHTS}
          render={(list) => (
            <ul>
              {list.map((entry, idx) => (
                <li key={idx}>{entry}</li>
              ))}
            </ul>
          )}
        />
      </section>

      <section style={{ border: "1px solid #ddd", padding: "10px" }}>
        <h3>Normal vs. HOC vs. Render Props</h3>
        <p><strong>Normal Component:</strong> Direct rendering with explicit props; simplest to read.</p>
        <p><strong>HOC (withLogger):</strong> Wraps a component to reuse cross-cutting logic like logging; can obscure prop flow if stacked deeply.</p>
        <p><strong>Render Props:</strong> Delegates what to render to a function prop while sharing state/data flexibly.</p>
      </section>
    </main>
  );
}
