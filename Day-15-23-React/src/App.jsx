import { useEffect, useState } from "react";
import axios from "axios";
import StudentCard from "./components/StudentCard";

const API_URL = "http://localhost:8080/api/students";

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ studentName: "", department: "", email: "", marks: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
      setError("");
    } catch (e) {
      setError("Failed to fetch students from backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadStudents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName || !form.email.includes("@")) {
      setError("Enter a valid name and email.");
      return;
    }
    try {
      await axios.post(API_URL, { ...form, marks: Number(form.marks) });
      setForm({ studentName: "", department: "", email: "", marks: "" });
      loadStudents();
    } catch {
      setError("Failed to add student.");
    }
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    loadStudents();
  };

  const filtered = students.filter((s) =>
    s.studentName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 720, margin: "24px auto", fontFamily: "sans-serif" }}>
      <h1>Student Management System</h1>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8, marginBottom: 16 }}>
        <input placeholder="Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} />
        <input placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="number" placeholder="Marks" value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} />
        <button type="submit">Add Student</button>
      </form>
      <input
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", marginBottom: 12, padding: 6 }}
      />
      {loading ? <p>Loading...</p> : filtered.map((s) => <StudentCard key={s.studentId} student={s} onDelete={handleDelete} />)}
    </div>
  );
}
