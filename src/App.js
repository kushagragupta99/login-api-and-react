
 import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

function App() {
 
  const navigate = useNavigate();

  const [isSigningIn, setIsSigningIn] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const 
  handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!form.email || !form.password || (!isSigningIn && !form.name)) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);

    try {
      const endpoint = isSigningIn ? "http://localhost:3000/api/users/signin " : "http://localhost:3000/api/users/signup";
      const payload = isSigningIn 
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Something went wrong.");
      } else {
        if (isSigningIn) {
          // Assuming your backend sends { token: "JWT_TOKEN_HERE"} on login success
          localStorage.setItem("token", data.token);
          // eslint-disable-next-line no-undef
          navigate("/dashboard"); // Redirect to the after login page
        } else {
          alert("Signed up successfully!");
          setForm({ name: "", email: "", password: "" });
          setIsSigningIn(true); // Switch to login after sign up
        }
      }
    } catch (err) {
      setError("Network error.");
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 350, margin: "50px auto", padding: 30, border: "1px solid #ccc" }}>
      <div style={{ marginBottom: 20, textAlign: "center" }}>
        <button
          onClick={() => setIsSigningIn(true)}
          disabled={isSigningIn}
          style={{ marginRight: 10 }}
        >
          Sign In
        </button>
        <button
          onClick={() => setIsSigningIn(false)}
          disabled={!isSigningIn}
        >
          Sign Up
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        {!isSigningIn && (
          <div style={{ marginBottom: 12 }}>
            <label>
              Name:
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required={!isSigningIn}
              />
            </label>
          </div>
        )}
        <div style={{ marginBottom: 12 }}>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            Password:
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : isSigningIn ? "Sign In" : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

export default App;
