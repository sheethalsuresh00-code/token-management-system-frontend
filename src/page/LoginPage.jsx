import React from "react";

function LoginPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Hospital Token System</h1>

      <h2>Login</h2>

      <div>
        <label>Admin Password</label>
        <br />
        <input type="password" placeholder="Admin Password" />
      </div>

      <br />

      <div>
        <label>Doctor Password</label>
        <br />
        <input type="password" placeholder="Doctor Password" />
      </div>

      <br />

      <div>
        <label>Reception Password</label>
        <br />
        <input type="password" placeholder="Reception Password" />
      </div>

      <br />

      <button>Login</button>
    </div>
  );
}

export default LoginPage;