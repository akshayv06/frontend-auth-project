import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const doLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="card row" style={{ justifyContent: "space-between" }}>
      <div style={{ fontWeight: 700 }}>Task Manager</div>
      <div className="row">
        {user && <div style={{ marginRight: 8 }}>{user.name || user.email} ({user.role || 'user'})</div>}
        <button onClick={doLogout}>Logout</button>
      </div>
    </div>
  );
}
