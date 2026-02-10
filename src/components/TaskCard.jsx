import React from "react";
import jwtDecode from "jwt-decode";

export default function TaskCard({ task, onDelete, onRefresh }) {
  let role = null;
  try {
    const t = localStorage.getItem("token");
    if (t) role = jwtDecode(t).role;
  } catch {}

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontWeight: 700 }}>{task.title}</div>
          <div style={{ color: "#555" }}>{task.description}</div>
        </div>
        {role === "admin" && (
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => alert('Edit not implemented')}>Edit</button>
            <button onClick={onDelete} style={{ background: '#dc2626' }}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}
