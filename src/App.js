import React, { useState } from "react";

export default function App() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("");

  const [login, setLogin] = useState({
    user: "",
    pass: ""
  });

  const [counter, setCounter] = useState(1000);

  const [patients, setPatients] = useState([]);
  const [current, setCurrent] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    address: "",
    doctor: "",
    contact: ""
  });

  /* ================= VOICE ================= */
  const speak = (text) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = "en-IN";
    msg.rate = 1;

    setTimeout(() => {
      window.speechSynthesis.speak(msg);
    }, 150);
  };

  /* ================= LOGIN ================= */
  const handleLogin = () => {
    const u = login.user.trim();
    const p = login.pass.trim();

    if (!role) return alert("Select role");

    if (role === "doctor" && u === "doctor" && p === "1234")
      setPage("dashboard");
    else if (role === "admin" && u === "admin" && p === "admin")
      setPage("dashboard");
    else if (role === "reception" && u === "reception" && p === "1234")
      setPage("dashboard");
    else alert("Login failed");
  };

  /* ================= LOGOUT ================= */
  const logout = () => {
    setPage("login");
    setRole("");
    setLogin({ user: "", pass: "" });
    setCurrent(null);
  };

  /* ================= ADD PATIENT ================= */
  const addPatient = () => {
    if (!form.name || !form.age || !form.contact)
      return alert("Fill required fields");

    const newPatient = {
      token: patients.length + 1,
      opNo: "OP-" + (counter + 1),

      name: form.name,
      age: form.age,
      gender: form.gender,
      address: form.address,
      doctor: form.doctor,
      contact: form.contact
    };

    setPatients([...patients, newPatient]);
    setCounter(counter + 1);

    setForm({
      name: "",
      age: "",
      gender: "",
      address: "",
      doctor: "",
      contact: ""
    });

    speak(`OP ${newPatient.opNo} registered successfully`);
  };

  /* ================= CALL NEXT ================= */
  const callNext = () => {
    if (patients.length === 0) {
      speak("No patients in queue");
      return;
    }

    const next = patients[0];
    setPatients(patients.slice(1));
    setCurrent(next);

    speak(
      `Token ${next.token}. OP ${next.opNo}. ${next.name}. Please proceed to doctor.`
    );
  };

  const recall = () => {
    if (!current) return;
    speak(`Recall patient ${current.name}`);
  };

  /* ================= LOGIN PAGE ================= */
  if (page === "login") {
    return (
      <div style={styles.center}>
        <div style={styles.loginBox}>
          <h2>🏥 Hospital System</h2>

          <div style={styles.row}>
            <button onClick={() => setRole("doctor")}>Doctor</button>
            <button onClick={() => setRole("admin")}>Admin</button>
            <button onClick={() => setRole("reception")}>Reception</button>
          </div>

          <input
            placeholder="Username"
            value={login.user}
            onChange={(e) =>
              setLogin({ ...login, user: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={login.pass}
            onChange={(e) =>
              setLogin({ ...login, pass: e.target.value })
            }
          />

          <button onClick={handleLogin}>LOGIN</button>
        </div>
      </div>
    );
  }

  /* ================= DASHBOARD ================= */
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2>🏥 {role.toUpperCase()} PANEL</h2>

        <button onClick={logout} style={styles.logoutBtn}>
          🚪 Logout
        </button>
      </div>

      {/* ================= RECEPTION ================= */}
      {role === "reception" && (
        <div style={styles.card}>
          <h3>📋 Reception Registration</h3>

          <h2 style={{ color: "green" }}>
            OP NUMBER: OP-{counter + 1}
          </h2>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Age"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <input
            placeholder="Gender"
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
          />

          <input
            placeholder="Address"
            value={form.address}
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
          />

          <input
            placeholder="Doctor Type"
            value={form.doctor}
            onChange={(e) =>
              setForm({ ...form, doctor: e.target.value })
            }
          />

          <input
            placeholder="Contact Number"
            value={form.contact}
            onChange={(e) =>
              setForm({ ...form, contact: e.target.value })
            }
          />

          <button onClick={addPatient}>
            🎫 Generate OP Token
          </button>

          <hr />

          <button onClick={callNext}>📢 Call Next</button>
          <button onClick={recall}>🔁 Recall</button>

          {current && (
            <div style={styles.now}>
              <h3>NOW SERVING</h3>
              <p>{current.opNo}</p>
              <p>{current.name}</p>
              <p>📞 {current.contact}</p>
            </div>
          )}

          <h3>📋 Patient Queue</h3>

          {patients.map((p) => (
            <div key={p.token} style={styles.queue}>
              <b>{p.opNo}</b> - {p.name} <br />
              Age: {p.age} | Gender: {p.gender} <br />
              📞 {p.contact}
            </div>
          ))}
        </div>
      )}

      {/* DOCTOR */}
      {role === "doctor" && (
        <div style={styles.card}>
          <h3>Doctor Panel</h3>

          {patients.map((p) => (
            <div key={p.token}>
              {p.opNo} - {p.name}
              <button onClick={() => speak(p.name)}>
                Call
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ADMIN */}
      {role === "admin" && (
        <div style={styles.card}>
          <h3>Admin Panel</h3>
          <p>Total Patients: {patients.length}</p>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  center: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#4facfe"
  },

  loginBox: {
    width: 350,
    background: "white",
    padding: 20,
    borderRadius: 10,
    textAlign: "center"
  },

  row: {
    display: "flex",
    justifyContent: "space-between"
  },

  page: {
    padding: 20,
    fontFamily: "Arial"
  },

  header: {
    display: "flex",
    justifyContent: "space-between"
  },

  card: {
    marginTop: 20,
    padding: 15,
    border: "1px solid #ccc",
    borderRadius: 10
  },

  queue: {
    padding: 8,
    borderBottom: "1px solid #ddd"
  },

  now: {
    background: "#22c55e",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    color: "white"
  },

  logoutBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer"
  }
};
