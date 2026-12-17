import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <section>
      <h2>Protected Student Dashboard</h2>
      <p>Signed in as: <strong>{user?.name}</strong> ({user?.role})</p>
      <p>Attendance: 92% | Enrolled Courses: 4</p>
    </section>
  );
}
