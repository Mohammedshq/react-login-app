import React from "react";

function Dashboard({ name, onLogout }) {
  return (
    <div>
      <h2>Welcome, {name} 👋</h2>
      <p>You are logged in as an employee.</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
