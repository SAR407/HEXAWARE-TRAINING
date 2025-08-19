import React from "react";

function Dashboard() {
  const username = localStorage.getItem("username");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Welcome, {username} 🎉</h2>
      <p>You are now logged in successfully.</p>
    </div>
  );
}

export default Dashboard;
