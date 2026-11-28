
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "25px",
  background: "transparent",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: "180px"
};

const linkStyle = {
  display: "inline-block",
  marginTop: "15px",
  fontWeight: "600",
  textDecoration: "none"
};

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/api/auth/signout", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error("Signout error:", error);
    }

    logout();
    navigate("/signin");
  };

  if (!user || user.role !== "admin") {
    return (
      <section className="container page-section">
        <h1>Access Denied</h1>
        <p>Administrator access is required.</p>
        <Link to="/">Return Home</Link>
      </section>
    );
  }

  return (
    <section className="container page-section">

      <div style={{ marginBottom: "35px" }}>
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user.name}</p>
        <p>
          <strong>Role:</strong> {user.role}
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "30px"
        }}
      >

        <div style={cardStyle}>
          <div>
            <h2>Projects</h2>
            <p>Manage your portfolio projects.</p>
          </div>

          <Link
            to="/admin/projects"
            style={linkStyle}
          >
            Manage Projects →
          </Link>
        </div>

        <div style={cardStyle}>
          <div>
            <h2>Education</h2>
            <p>Manage qualifications and education records.</p>
          </div>

          <Link
            to="/admin/education"
            style={linkStyle}
          >
            Manage Education →
          </Link>
        </div>

        <div style={cardStyle}>
          <div>
            <h2>Contacts</h2>
            <p>View and manage contact submissions.</p>
          </div>

          <Link
            to="/admin/contacts"
            style={linkStyle}
          >
            Manage Contacts →
          </Link>
        </div>

      </div>

      <button
        onClick={handleLogout}
        className="btn btn-dark"
        style={{ marginTop: "35px" }}
      >
        Sign Out
      </button>

    </section>
  );
}
