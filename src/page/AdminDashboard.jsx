import React, { useState } from "react";

export default function DoctorDashboard() {
  const [patients, setPatients] = useState([
    { token: 1, name: "John", age: 45 },
    { token: 2, name: "Anu", age: 30 },
    { token: 3, name: "Rahul", age: 50 }
  ]);

  const [current, setCurrent] = useState(null);

  const speak = (text) => {
    const msg = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(msg);
  };

  const call = (p) => {
    setCurrent(p);
    speak("Token " + p.token + " " + p.name + " please come");
  };

  const skip = (token) => {
    const skipped = patients.find(p => p.token === token);
    const rest = patients.filter(p => p.token !== token);
    setPatients([...rest, skipped]);
  };

  return (
    <div>
      <h2>Doctor Dashboard</h2>

      {current && (
        <h3>
          Current: {current.token} - {current.name}
        </h3>
      )}

      <table border="1">
        <thead>
          <tr>
            <th>Token</th>
            <th>Name</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map(p => (
            <tr key={p.token}>
              <td>{p.token}</td>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>
                <button onClick={() => call(p)}>Call</button>
                <button onClick={() => skip(p.token)}>Skip</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}