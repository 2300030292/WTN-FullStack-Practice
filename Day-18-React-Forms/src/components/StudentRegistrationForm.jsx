import { useRef, useState } from "react";

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "CSE",
  gender: "Male"
};

export default function StudentRegistrationForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedList, setSubmittedList] = useState([]);
  const quickRollRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.studentName.trim()) {
      nextErrors.studentName = "Student Name is required.";
    }
    if (!/^[A-Za-z0-9-]{3,15}$/.test(form.rollNumber.trim())) {
      nextErrors.rollNumber = "Roll Number must be 3-15 alphanumeric/hyphen characters.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.department.trim()) {
      nextErrors.department = "Department is required.";
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedList((prev) => [
      ...prev,
      {
        ...form,
        studentName: form.studentName.trim(),
        rollNumber: form.rollNumber.trim(),
        email: form.email.trim(),
        refRollNote: quickRollRef.current?.value || ""
      }
    ]);
    setForm(INITIAL_FORM);
    if (quickRollRef.current) {
      quickRollRef.current.value = "";
    }
  };

  return (
    <div>
      <h2>Student Registration Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: "8px" }}>
          <label>Student Name: </label>
          <input
            type="text"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Full name"
          />
          {errors.studentName && <div style={{ color: "crimson" }}>{errors.studentName}</div>}
        </div>

        <div style={{ marginBottom: "8px" }}>
          <label>Roll Number: </label>
          <input
            type="text"
            name="rollNumber"
            value={form.rollNumber}
            onChange={handleChange}
            placeholder="e.g. 2300030292"
          />
          {errors.rollNumber && <div style={{ color: "crimson" }}>{errors.rollNumber}</div>}
        </div>

        <div style={{ marginBottom: "8px" }}>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="student@example.com"
          />
          {errors.email && <div style={{ color: "crimson" }}>{errors.email}</div>}
        </div>

        <div style={{ marginBottom: "8px" }}>
          <label>Department: </label>
          <select name="department" value={form.department} onChange={handleChange}>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="EEE">EEE</option>
          </select>
        </div>

        <div style={{ marginBottom: "8px" }}>
          <label>Gender: </label>
          <label style={{ marginLeft: "6px" }}>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={form.gender === "Male"}
              onChange={handleChange}
            />{" "}
            Male
          </label>
          <label style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={form.gender === "Female"}
              onChange={handleChange}
            />{" "}
            Female
          </label>
          <label style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              name="gender"
              value="Other"
              checked={form.gender === "Other"}
              onChange={handleChange}
            />{" "}
            Other
          </label>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Uncontrolled Batch/Ref Note (useRef): </label>
          <input type="text" ref={quickRollRef} placeholder="Optional note" />
        </div>

        <button type="submit">Register Student</button>
      </form>

      <section style={{ marginTop: "16px" }}>
        <h3>Submitted Students ({submittedList.length})</h3>
        {submittedList.map((s, idx) => (
          <div key={idx} style={{ border: "1px solid #ccc", padding: "8px", marginBottom: "8px" }}>
            <p><strong>Name:</strong> {s.studentName} | <strong>Roll No:</strong> {s.rollNumber}</p>
            <p><strong>Email:</strong> {s.email} | <strong>Dept:</strong> {s.department} | <strong>Gender:</strong> {s.gender}</p>
            {s.refRollNote && <p><strong>Ref Note:</strong> {s.refRollNote}</p>}
          </div>
        ))}
      </section>
    </div>
  );
}
