import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DoctorLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const login = () => {
    if (user === "doctor" && pass === "1234") {
      nav("/doctor-dashboard");
    } else {
      alert("Invalid Doctor Login");
    }
  };

  return (
    <div>
      <h2>Doctor Login</h2>
      <input placeholder="Username" onChange={(e) => setUser(e.target.value)} />
      <input placeholder="Password" type="password" onChange={(e) => setPass(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  );
}