
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API = "http://localhost:3000/api/projects";

const emptyForm = {
  title: "",
  firstname: "",
  lastname: "",
  email: "",
  completion: "",
  description: "",
  type: "Full-stack web application",
  role: "",
  tags: "",
  theme: "project-dark",
  image: "",
  accent: ""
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

export default function AdminProjects() {
  const { token } = useAuth();

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const loadProjects = async () => {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load projects");

      const data = await response.json();
      setProjects(Array.isArray(data) ? data : data.projects || data.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const url = editingId ? `${API}/${editingId}` : API;

      const projectData = {
        ...form,
        completion: form.completion || null,
        tags: form.tags.split(",").map(tag => tag.trim()).filter(Boolean)
      };

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(projectData)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.message || "Operation failed");
      }

      setMessage(editingId
        ? "Project updated successfully!"
        : "Project created successfully!");

      setForm(emptyForm);
      setEditingId(null);
      await loadProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);

    setForm({
      title: project.title || "",
      firstname: project.firstname || "",
      lastname: project.lastname || "",
      email: project.email || "",
      completion: project.completion
        ? new Date(project.completion).toISOString().split("T")[0]
        : "",
      description: project.description || "",
      type: project.type || "Full-stack web application",
      role: project.role || "",
      tags: Array.isArray(project.tags) ? project.tags.join(", ") : "",
      theme: project.theme || "project-dark",
      image: project.image || "",
      accent: project.accent || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");

      setMessage("Project deleted successfully!");
      await loadProjects();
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
    { name: "title", label: "Project Title", required: true },
    { name: "firstname", label: "First Name", required: true },
    { name: "lastname", label: "Last Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "completion", label: "Completion Date", type: "date" },
    { name: "type", label: "Project Category" },
    { name: "image", label: "Project Image Path" },
    { name: "accent", label: "Image Accent Text" }
  ];

  return (
    <section className="container page-section">
      <h1>Manage Projects</h1>
      <p>Add, edit and delete your portfolio projects.</p>
      <p><Link to="/admin">← Back to Dashboard</Link></p>

      {error && <p role="alert" style={{ color: "red" }}>{error}</p>}
      {message && <p role="status" style={{ color: "green" }}>{message}</p>}

      <div style={{
        maxWidth: "750px",
        padding: "25px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        marginTop: "25px"
      }}>
        <h2>{editingId ? "Edit Project" : "Add New Project"}</h2>

        <form onSubmit={handleSubmit}>
          {fields.map(field => (
            <div key={field.name} style={fieldStyle}>
              <label htmlFor={field.name}>{field.label}</label>
              <input
                id={field.name}
                name={field.name}
                type={field.type || "text"}
                value={form[field.name]}
                onChange={handleChange}
                required={field.required || false}
                style={inputStyle}
              />
            </div>
          ))}

          <div style={fieldStyle}>
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="role">Your Role</label>
            <textarea
              id="role"
              name="role"
              value={form.role}
              onChange={handleChange}
              rows={3}
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="tags">Technology Tags</label>
            <input
              id="tags"
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="React, Node.js, Express, MongoDB"
              style={inputStyle}
            />
            <small>Separate each technology with a comma.</small>
          </div>

          <div style={fieldStyle}>
            <label htmlFor="theme">Project Theme</label>
            <select
              id="theme"
              name="theme"
              value={form.theme}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="project-dark">Dark Navy</option>
              <option value="project-light">Light</option>
              <option value="project-sage">Sage</option>
              <option value="project-sand">Sand</option>
            </select>
          </div>

          <button type="submit" className="btn btn-dark" style={{ marginTop: "10px" }}>
            {editingId ? "Update Project" : "Add Project"}
          </button>

          {editingId && (
            <button type="button" onClick={cancelEdit} style={{ marginLeft: "10px" }}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>Existing Projects ({projects.length})</h2>

        {loading ? (
          <p>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p>No projects have been added yet.</p>
        ) : (
          projects.map(project => (
            <div key={project._id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              marginBottom: "15px"
            }}>
              <h3>{project.title}</h3>
              <p>{project.type}</p>
              <p>{project.description}</p>
              <p>{project.role}</p>
              <p>{project.tags?.join(", ")}</p>

              <button onClick={() => handleEdit(project)} className="btn btn-dark">
                Edit
              </button>

              <button onClick={() => handleDelete(project._id)} style={{ marginLeft: "10px" }}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
