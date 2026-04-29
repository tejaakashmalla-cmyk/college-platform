"use client";

import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>🔐 Login</h1>

      <input
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: 10,
          width: "100%",
          marginTop: 20,
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          marginTop: 20,
          padding: 10,
          background: "#2563eb",
          color: "white",
          border: "none",
        }}
      >
        Login
      </button>
    </div>
  );
}