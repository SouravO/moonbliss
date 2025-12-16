import { Link } from "react-router-dom";
import "../styles/Home.css";

export default function Home() {
  return (
    <div className="page">
      <div className="page-content">
        <h1>Welcome to Capacitor Demo</h1>
        <p>This is a multi-page React application running on Capacitor.</p>

        <nav className="demo-nav">
          <Link to="/dashboard" className="nav-link">
            Dashboard
          </Link>
          <Link to="/profile" className="nav-link">
            Profile
          </Link>
          <Link to="/settings" className="nav-link">
            Settings
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
        </nav>

        <div className="intro-text">
          <p>
            Choose a page from the navigation menu above to explore the demo.
          </p>
        </div>
      </div>
    </div>
  );
}
