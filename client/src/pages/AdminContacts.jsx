
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API = "http://localhost:3000/api/contacts";

const emptyForm = {
  firstname: "",
  lastname: "",
  email: "",
  phone: "",
  message: ""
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

export default function AdminContacts() {
  const { token } = useAuth();

  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };

  const loadContacts = async () => {
    try {
      const response = await fetch(API, { headers });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Could not load contacts"
        );
      }

      setContacts(
        Array.isArray(data)
          ? data
          : data.contacts || data.data || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadContacts();
    } else {
      setLoading(false);
      setError("Please sign in as an administrator.");
    }
  }, [token]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleEdit = (contact) => {
    setEditingId(contact._id);

    setForm({
      firstname: contact.firstname || "",
      lastname: contact.lastname || "",
      email: contact.email || "",
      phone: contact.phone || "",
      message: contact.message || ""
    });

    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Update failed"
        );
      }

      setMessage("Contact updated successfully!");
      setEditingId(null);
      setForm(emptyForm);

      await loadContacts();

    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this contact submission?")) {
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
        throw new Error(
          data.error || data.message || "Delete failed"
        );
      }

      setMessage("Contact deleted successfully!");
      await loadContacts();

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
      name: "firstname",
      label: "First Name",
      required: true
    },
    {
      name: "lastname",
      label: "Last Name",
      required: true
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      required: true
    },
    {
      name: "phone",
      label: "Phone Number"
    }
  ];

  return (
    <section className="container page-section">

      <h1>Manage Contacts</h1>

      <p>
        View and manage messages submitted through your portfolio.
      </p>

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

      {editingId && (
        <div
          style={{
            maxWidth: "650px",
            padding: "25px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            marginTop: "25px"
          }}
        >

          <h2>Edit Contact</h2>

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
                  required={field.required || false}
                  style={inputStyle}
                />

              </div>
            ))}

            <div style={fieldStyle}>

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                style={inputStyle}
              />

            </div>

            <button
              type="submit"
              className="btn btn-dark"
              style={{ marginTop: "10px" }}
            >
              Update Contact
            </button>

            <button
              type="button"
              onClick={cancelEdit}
              style={{ marginLeft: "10px" }}
            >
              Cancel
            </button>

          </form>
        </div>
      )}

      <div style={{ marginTop: "40px" }}>

        <h2>Contact Submissions ({contacts.length})</h2>

        {loading ? (
          <p>Loading contacts...</p>
        ) : contacts.length === 0 ? (
          <p>No contact submissions found.</p>
        ) : (

          contacts.map((contact) => (
            <div
              key={contact._id}
              style={{
                border: "1px solid #ddd",
                padding: "20px",
                borderRadius: "12px",
                marginBottom: "18px"
              }}
            >

              <h3>
                {contact.firstname} {contact.lastname}
              </h3>

              <p>
                <strong>Email:</strong> {contact.email}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {contact.phone || "Not provided"}
              </p>

              <p>
                <strong>Message:</strong> {contact.message}
              </p>

              {contact.createdAt && (
                <p>
                  <small>
                    Submitted:{" "}
                    {new Date(contact.createdAt).toLocaleString()}
                  </small>
                </p>
              )}

              <button
                className="btn btn-dark"
                onClick={() => handleEdit(contact)}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(contact._id)}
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
