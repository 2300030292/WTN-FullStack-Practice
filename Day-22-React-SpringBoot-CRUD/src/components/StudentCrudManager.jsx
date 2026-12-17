import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8081/api/students";

const INITIAL_STUDENTS = [
  { id: 101, name: "Aarav Rao", department: "CSE", marks: 91 },
  { id: 102, name: "Diya Nair", department: "ECE", marks: 87 }
];

export default function StudentCrudManager() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", department: "CSE", marks: "" });
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState("");
  const [offlineMode, setOfflineMode] = useState(false);

  const loadStudents = async () => {
    try {
      const res = await axios.get(API_URL, { timeout: 1500 });
      setStudents(Array.isArray(res.data) ? res.data : []);
      setOfflineMode(false);
      setStatus("Loaded students from Spring Boot API.");
    } catch {
      setOfflineMode(true);
      setStudents((prev) => (prev.length ? prev : INITIAL_STUDENTS));
      setStatus("Spring Boot backend unreachable (8081) — using local CRUD state.");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || form.marks === "") {
      setStatus("Name and marks are required.");
      return;
    }

    const payload = {
      id: form.id ? Number(form.id) : Date.now(),
      name: form.name.trim(),
      department: form.department.trim() || "CSE",
      marks: Number(form.marks)
    };

    if (editingId !== null) {
      if (!offlineMode) {
        try {
          await axios.put(`${API_URL}/${editingId}`, payload, { timeout: 1500 });
        } catch {
          setOfflineMode(true);
        }
      }
      setStudents((prev) => prev.map((s) => (s.id === editingId ? { ...payload, id: editingId } : s)));
      setEditingId(null);
      setStatus(`Updated student #${editingId}.`);
    } else {
      let created = payload;
      if (!offlineMode) {
        try {
          const res = await axios.post(API_URL, payload, { timeout: 1500 });
          if (res?.data?.id) created = res.data;
        } catch {
          setOfflineMode(true);
        }
      }
      setStudents((prev) => [...prev, created]);
      setStatus(`Added student ${created.name}.`);
    }

    setForm({ id: "", name: "", department: "CSE", marks: "" });
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setForm({
      id: student.id,
      name: student.name,
      department: student.department,
      marks: student.marks
    });
  };

  const handleDelete = async (id) => {
    if (!offlineMode) {
      try {
        await axios.delete(`${API_URL}/${id}`, { timeout: 1500 });
      } catch {
        setOfflineMode(true);
      }
    }
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setStatus(`Deleted student #${id}.`);
  };

  return (
    <div>
      <p><strong>Endpoint:</strong> <code>{API_URL}</code> | <strong>Mode:</strong> {offlineMode ? "Local Fallback" : "Spring Boot Connected"}</p>
      {status && <p style={{ color: "#1d4ed8" }}>{status}</p>}

      <form onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Student name"
          style={{ marginRight: "8px" }}
        />
        <select name="department" value={form.department} onChange={handleChange} style={{ marginRight: "8px" }}>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="EEE">EEE</option>
        </select>
        <input
          type="number"
          name="marks"
          value={form.marks}
          onChange={handleChange}
          placeholder="Marks"
          style={{ width: "90px", marginRight: "8px" }}
        />
        <button type="submit">{editingId !== null ? "Update Student" : "Add Student"}</button>
        {editingId !== null && (
          <button
            type="button"
            style={{ marginLeft: "8px" }}
            onClick={() => {
              setEditingId(null);
              setForm({ id: "", name: "", department: "CSE", marks: "" });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.department}</td>
              <td>{s.marks}</td>
              <td>
                <button type="button" onClick={() => handleEdit(s)}>Edit</button>
                <button type="button" onClick={() => handleDelete(s.id)} style={{ marginLeft: "6px" }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
