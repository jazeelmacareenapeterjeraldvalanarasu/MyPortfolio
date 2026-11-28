
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API = "http://localhost:3000/api/qualifications";

const emptyForm = {
  title: "",
  college: "",
  period: "",
  country: "",
  email: "",
  completion: "",
  description: "",
  gpa: ""
};

const fieldStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  marginBottom: "18px"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "15px",
  boxSizing: "border-box"
};

export default function AdminEducation() {
  const { token } = useAuth();

  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const loadEducation = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Could not load education records");
      }

      const data = await response.json();

      setItems(
        Array.isArray(data)
          ? data
          : data.qualifications || data.data || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEducation();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      const url = editingId
        ? `${API}/${editingId}`
        : API;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify({
          ...form,
          completion: form.completion || null
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Operation failed"
        );
      }

      setMessage(
        editingId
          ? "Education updated successfully!"
          : "Education added successfully!"
      );

      setForm(emptyForm);
      setEditingId(null);

      await loadEducation();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);

    setForm({
      title: item.title || "",
      college: item.college || "",
      period: item.period || "",
      country: item.country || "",
      email: item.email || "",
      completion: item.completion
        ? new Date(item.completion).toISOString().split("T")[0]
        : "",
      description: item.description || "",
      gpa: item.gpa || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this education record?")) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setMessage("Education deleted successfully!");
      await loadEducation();
    } catch (err) {
      setError(err.message);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
  };

  const fields = [
    {
      name: "title",
      label: "Qualification / Course",
      required: true,
      placeholder: "Example: B.E. Computer Science"
    },
    {
      name: "college",
      label: "College / University",
      required: true,
      placeholder: "Example: Centennial College"
    },
    {
      name: "period",
      label: "Study Period",
      required: true,
      placeholder: "Example: 2026 – PRESENT"
    },
    {
      name: "country",
      label: "Country",
      required: true,
      placeholder: "Example: Canada"
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true
    },
    {
      name: "completion",
      label: "Completion Date",
      type: "date"
    },
    {
      name: "gpa",
      label: "GPA / CGPA",
      placeholder: "Example: 8.65 CGPA"
    }
  ];

  return (
    <section className="container page-section">
      <h1>Manage Education</h1>

      <p>Add, edit and delete your education records.</p>

      <p>
        <Link to="/admin">← Back to Dashboard</Link>
      </p>

      {error && (
        <p role="alert" style={{ color: "red" }}>
          {error}
        </p>
      )}

      {message && (
        <p role="status" style={{ color: "green" }}>
          {message}
        </p>
      )}

      <div
        style={{
          maxWidth: "650px",
          padding: "25px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          marginTop: "25px"
        }}
      >
        <h2>{editingId ? "Edit Education" : "Add Education"}</h2>

        <form onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div key={field.name} style={fieldStyle}>
              <label htmlFor={field.name}>
                {field.label}
              </label>

              <input
                id={field.name}
                name={field.name}
                type={field.type || "text"}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder || ""}
                required={field.required || false}
                style={inputStyle}
              />
            </div>
          ))}

          <div style={fieldStyle}>
            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark"
            style={{ marginTop: "10px" }}
          >
            {editingId ? "Update Education" : "Add Education"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              style={{ marginLeft: "10px" }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>Education Records ({items.length})</h2>

        {loading ? (
          <p>Loading...</p>
        ) : items.length === 0 ? (
          <p>No education records found.</p>
        ) : (
          items.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "10px",
                marginBottom: "15px"
              }}
            >
              <h3>{item.title}</h3>

              <p>
                <strong>College / University:</strong>{" "}
                {item.college || "Not entered"}
              </p>

              <p>
                <strong>Study Period:</strong>{" "}
                {item.period || "Not entered"}
              </p>

              <p>
                <strong>Country:</strong>{" "}
                {item.country || "Not entered"}
              </p>

              {item.gpa && (
                <p>
                  <strong>GPA / CGPA:</strong> {item.gpa}
                </p>
              )}

              <p>{item.description}</p>
              <p>{item.email}</p>

              <button
                className="btn btn-dark"
                onClick={() => handleEdit(item)}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item._id)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
