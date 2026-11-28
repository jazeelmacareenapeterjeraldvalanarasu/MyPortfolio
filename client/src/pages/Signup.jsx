
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api/users";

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

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    try {
      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: `${form.firstname} ${form.lastname}`.trim(),
          firstname: form.firstname,
          lastname: form.lastname,
          email: form.email,
          password: form.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
          data.error ||
          "Account creation failed."
        );
      }

      setMessage(
        "Account created successfully! Redirecting to sign in..."
      );

      setTimeout(() => {
        navigate("/signin");
      }, 1200);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container page-section">

      <div
        style={{
          maxWidth: "450px",
          margin: "40px auto",
          padding: "30px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          boxSizing: "border-box"
        }}
      >

        <h1>Create Account</h1>

        <p>Join and create your portfolio account.</p>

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

        <form onSubmit={handleSubmit}>

          <div style={fieldStyle}>
            <label htmlFor="firstname">
              First Name
            </label>

            <input
              id="firstname"
              type="text"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              placeholder="Enter your first name"
              autoComplete="given-name"
              required
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="lastname">
              Last Name
            </label>

            <input
              id="lastname"
              type="text"
              name="lastname"
              value={form.lastname}
              onChange={handleChange}
              placeholder="Enter your last name"
              autoComplete="family-name"
              required
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              autoComplete="email"
              required
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              autoComplete="new-password"
              required
              minLength={6}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            className="btn btn-dark"
            disabled={loading}
            style={{
              marginTop: "10px",
              width: "100%"
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p style={{ marginTop: "20px" }}>
          Already have an account?{" "}
          <Link to="/signin">Sign In</Link>
        </p>

      </div>

    </section>
  );
}
