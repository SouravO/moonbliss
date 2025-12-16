import { Link } from "react-router-dom";
import "../styles/About.css";

export default function About() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>About</h1>
        <Link to="/" className="back-link">
          ← Back Home
        </Link>
      </div>

      <div className="page-content">
        <div className="about-card">
          <h2>Capacitor React Demo App</h2>
          <p className="version">Version 1.0.0</p>

          <section className="about-section">
            <h3>What is this app?</h3>
            <p>
              This is a demonstration multi-page React application built with
              Vite and powered by Apache Capacitor. It showcases how to build
              cross-platform mobile apps using web technologies.
            </p>
          </section>

          <section className="about-section">
            <h3>Technology Stack</h3>
            <ul>
              <li>⚛️ React 19</li>
              <li>⚡ Vite</li>
              <li>📱 Apache Capacitor</li>
              <li>🎯 React Router DOM</li>
              <li>🤖 Android & iOS Support</li>
            </ul>
          </section>

          <section className="about-section">
            <h3>Features</h3>
            <ul>
              <li>Multi-page routing with React Router</li>
              <li>Responsive design</li>
              <li>State management with React hooks</li>
              <li>Cross-platform mobile deployment</li>
            </ul>
          </section>

          <section className="about-section">
            <h3>Links</h3>
            <ul className="links-list">
              <li>
                <a
                  href="https://capacitorjs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Capacitor Docs
                </a>
              </li>
              <li>
                <a
                  href="https://react.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  React Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://vitejs.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vite Documentation
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
