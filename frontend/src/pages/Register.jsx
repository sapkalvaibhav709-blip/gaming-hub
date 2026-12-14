
import "./Register.css";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    // Validate form fields
    if (!name || !email || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const API_URL = (
        import.meta.env.VITE_API_URL || "http://localhost:8001"
      ).replace(/\/+$/, "");

      // Registration API request
      const response = await fetch(
        `${API_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            username: name,
            email: email,
            password: form.password,
          }),
        }
      );

      // Read backend response
      const contentType = response.headers.get("content-type");

      const data = contentType?.includes("application/json")
        ? await response.json()
        : await response.text();

      // Debugging information
      console.log("Registration API URL:", `${API_URL}/api/auth/register`);
      console.log("HTTP Status:", response.status);
      console.log("Backend Response:", data);

      // Handle API errors
      if (!response.ok) {
        const detail =
          typeof data === "object"
            ? data.detail || data.message
            : data;

        const errorMessage = Array.isArray(detail)
          ? detail
              .map((item) => {
                const field = item.loc?.join(".") || "Request";
                return `${field}: ${item.msg}`;
              })
              .join(", ")
          : detail || `Registration failed (${response.status})`;

        throw new Error(errorMessage);
      }

      // Registration successful
      alert("Account created successfully! Please login.");

      navigate("/login");

    } catch (err) {
      console.error("Registration error:", err);

      if (err instanceof TypeError) {
        setError(
          "Unable to connect to the backend. Check API URL, port forwarding, and CORS."
        );
      } else {
        setError(
          err.message || "Registration failed. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">

        <h1>GameHub</h1>
        <h2>Create Account</h2>

        <p>Join GameHub and start playing!</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name / Username"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password (minimum 8 characters)"
            value={form.password}
            onChange={handleChange}
            minLength={8}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
