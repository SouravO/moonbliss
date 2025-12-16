import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Profile.css";

export default function Profile() {
  const [user] = useState({
    name: "John Doe",
    email: "john@example.com",
    role: "Developer",
    joined: "January 2024",
    bio: "Building awesome apps with Capacitor and React",
  });

  return (
    <div className="page">
      <div className="page-header">
        <h1>Profile</h1>
        <Link to="/" className="back-link">
          ← Back Home
        </Link>
      </div>

      <div className="page-content">
        <div className="profile-card">
          <div className="avatar">👤</div>

          <div className="profile-info">
            <h2>{user.name}</h2>
            <p className="role">{user.role}</p>

            <div className="user-details">
              <div className="detail">
                <span className="label">Email:</span>
                <span className="value">{user.email}</span>
              </div>
              <div className="detail">
                <span className="label">Member Since:</span>
                <span className="value">{user.joined}</span>
              </div>
              <div className="detail">
                <span className="label">Bio:</span>
                <span className="value">{user.bio}</span>
              </div>
            </div>
          </div>

          <button className="edit-btn">Edit Profile</button>
        </div>
      </div>
    </div>
  );
}
