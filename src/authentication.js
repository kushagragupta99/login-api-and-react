import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Authentication() {
  const [signin, setSignin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate= useNavigate();

  const handleSubmit = async (e) => {
   
    e.preventDefault();
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    const endpoint = signin ? "http://localhost:3000/api/users/signin" : "http://localhost:3000/api/users/signup";
    const payload = signin ? { email, password } : { name, email, password };

    try {
      const response=await axios.post(endpoint, payload, { headers: { "Content-Type": "application/json" } });
    
        if (signin) {
    // Assume backend sends something like { token: "...", success: true } on success
    // and { success: false, message: "Invalid credentials" } on failure.

    if (response.data && response.data.token) {
      alert("Successfully signed in");
      localStorage.setItem("token", response.data.token); // Save token if any
      navigate("/dashboard");
    } else {
      // Login failed due to wrong credentials, show error
      alert(response.data.message || "Invalid email or password");
    }
  }
         else {
        alert("Successfully signed up");
        setName("");
        setEmail("");
        setPassword("");
        setSignin(true); // Switch to sign in after signup
      }
    } catch (error) {
      alert("Error during request");
    }
  };

  // Reset form when mode changes
  const switchToSignin = () => {
    setSignin(true);
    setName("");
    setEmail("");
    setPassword("");
  };

  const switchToSignup = () => {
    setSignin(false);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <>
      <button onClick={switchToSignin} disabled={signin} style={{ marginRight: 10 }}>
        Sign In
      </button>
      <button onClick={switchToSignup} disabled={!signin}>
        Sign Up
      </button>

      <form onSubmit={handleSubmit}>
        {!signin && (
          <label>
            Name
            <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        )}

        <label>
          Email
          <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>

        <label>
          Password
          <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        <button type="submit">{signin ? "Sign In" : "Sign Up"}</button>
      </form>
    </>
  );
}

export default Authentication;
