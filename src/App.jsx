import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [employeeName, setEmployeeName] = useState("");

  const handleLogin = (name, password) => {
    if (name === "employee" && password === "1234") {
      setEmployeeName(name);
      setIsAuthenticated(true);
    } else {
      alert("Invalid credentials");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmployeeName("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {isAuthenticated ? (
        <Dashboard name={employeeName} onLogout={handleLogout} />
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
