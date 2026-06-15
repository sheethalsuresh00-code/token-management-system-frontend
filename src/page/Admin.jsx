import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const login = () => {
    if (user === "admin" && pass === "admin123") {
      nav("/admin-dashboard");
    } else {
      alert("Invalid Admin Login");
    }
  };

  return (
    <div>
      <h2>Admin Login</h2>
      <input onChange={(e) => setUser(e.target.value)} />
      <input type="password" onChange={(e) => setPass(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}