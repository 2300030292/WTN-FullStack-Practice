import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";

const INITIAL_STUDENTS = [
  { studentId: 101, studentName: "Aarav Rao", department: "CSE", email: "aarav@example.com", marks: 91 },
  { studentId: 102, studentName: "Diya Nair", department: "ECE", email: "diya@example.com", marks: 87 },
  { studentId: 103, studentName: "Karthik Reddy", department: "IT", email: "karthik@example.com", marks: 78 },
  { studentId: 104, studentName: "Meera Sharma", department: "CSE", email: "meera@example.com", marks: 94 },
  { studentId: 105, studentName: "Rohan Verma", department: "EEE", email: "rohan@example.com", marks: 82 }
];

export default function App() {
  const [selectedStudent, setSelectedStudent] = useState(INITIAL_STUDENTS[0]);

  return (
    <div>
      <Header />
      <main>
        <StudentList students={INITIAL_STUDENTS} onSelect={setSelectedStudent} />
        <StudentDetails student={selectedStudent} />
      </main>
      <Footer />
    </div>
  );
}
