import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [stats] = useState({
    users: 1234,
    active: 856,
    inactive: 378,
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <Link to="/" className="back-link">
          ← Back Home
        </Link>
      </div>

      <div className="page-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-value">{stats.users}</p>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <p className="stat-value">{stats.active}</p>
          </div>
          <div className="stat-card">
            <h3>Inactive Users</h3>
            <p className="stat-value">{stats.inactive}</p>
          </div>
        </div>

        <div className="chart-placeholder">
          <p>📊 Chart would go here</p>
        </div>
      </div>
    </div>
  );
}
