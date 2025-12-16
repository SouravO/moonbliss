import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Settings.css";

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoSave: true,
    soundEnabled: true,
  });

  const toggleSetting = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Settings</h1>
        <Link to="/" className="back-link">
          ← Back Home
        </Link>
      </div>

      <div className="page-content">
        <div className="settings-list">
          <div className="setting-item">
            <div className="setting-info">
              <h3>Notifications</h3>
              <p>Receive push notifications</p>
            </div>
            <toggle-switch
              className={`toggle ${settings.notifications ? "active" : ""}`}
              onClick={() => toggleSetting("notifications")}
            >
              {settings.notifications ? "✓" : "○"}
            </toggle-switch>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Dark Mode</h3>
              <p>Enable dark theme</p>
            </div>
            <toggle-switch
              className={`toggle ${settings.darkMode ? "active" : ""}`}
              onClick={() => toggleSetting("darkMode")}
            >
              {settings.darkMode ? "✓" : "○"}
            </toggle-switch>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Auto Save</h3>
              <p>Automatically save changes</p>
            </div>
            <toggle-switch
              className={`toggle ${settings.autoSave ? "active" : ""}`}
              onClick={() => toggleSetting("autoSave")}
            >
              {settings.autoSave ? "✓" : "○"}
            </toggle-switch>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Sound Effects</h3>
              <p>Play sound on interactions</p>
            </div>
            <toggle-switch
              className={`toggle ${settings.soundEnabled ? "active" : ""}`}
              onClick={() => toggleSetting("soundEnabled")}
            >
              {settings.soundEnabled ? "✓" : "○"}
            </toggle-switch>
          </div>
        </div>

        <button className="save-btn">Save Settings</button>
      </div>
    </div>
  );
}
