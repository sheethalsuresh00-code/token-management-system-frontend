<div style={styles.card}>
  <h2>🧾 Reception - Patient Records</h2>

  <h3 style={{ color: "green" }}>
    Next OP Number: OP-{counter + 1}
  </h3>

  {/* FORM (optional if already exists) */}

  <hr />

  <h3>📋 Patient Details List</h3>

  {patients.map((p) => (
    <div key={p.token} style={styles.patientCard}>

      {/* HEADER */}
      <div style={styles.opHeader}>
        <h2>{p.opNo}</h2>
        <span style={styles.tokenBadge}>
          TOKEN #{p.token}
        </span>
      </div>

      {/* DETAILS */}
      <div style={styles.detailsBox}>
        <p><b>👤 Name:</b> {p.name}</p>
        <p><b>🎂 Age:</b> {p.age}</p>
        <p><b>⚧ Gender:</b> {p.gender}</p>
        <p><b>🏠 Address:</b> {p.address}</p>
        <p><b>🩺 Doctor:</b> {p.doctor}</p>

        {/* ⭐ CONTACT (IMPORTANT HIGHLIGHT) */}
        <div style={styles.contactHighlight}>
          📞 Contact Number: {p.contact}
        </div>
      </div>
    </div>
  ))}
</div>