const handleLogin = () => {
  const u = login.user.trim();
  const p = login.pass.trim();

  if (!role) {
    alert("Select a role first");
    return;
  }

  // 👨‍⚕️ DOCTOR
  if (role === "doctor") {
    if (u === "doctor" && p === "1234") {
      setPage("dashboard");
    } else {
      alert("Doctor login failed");
    }
  }

  // 🧑‍💼 ADMIN
  else if (role === "admin") {
    if (u === "admin" && p === "admin") {
      setPage("dashboard");
    } else {
      alert("Admin login failed");
    }
  }

  // 🧍 RECEPTION
  else if (role === "reception") {
    if (u === "reception" && p === "1234") {
      setPage("dashboard");
    } else {
      alert("Reception login failed");
    }
  }
};