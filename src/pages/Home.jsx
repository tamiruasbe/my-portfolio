import { Link } from "react-router-dom";
import "./styles/Home.css";
import ProfilePic from "../assets/profile.jpg";
import CV from "../assets/CV.pdf";
import EducationalDocuments from "../assets/EducationalDocuments.pdf";

export default function Home() {
  return (
    <div className="hero-grid">
      <div className="hero-text">
        <h4>Welcome to my workspace</h4>
        <h1>
          Hello, I'm Tamiru Asbe{" "}
          <span className="highlight">Frontend Developer</span>
        </h1>
        <p>
          I build advanced systems, design clean interfaces, and specialize in
          high-performance web engineering.
        </p>
        {/* Quick Contact Info Display */}
        <div className="contact-quick-links">
          <div className="contact-item">
            <strong>📧 Email:</strong>{" "}
            <a href="mailto:tamiruasbe10@gmail.com">tamiruasbe10@gmail.com</a>
          </div>
          <div className="contact-item">
            <strong>📞 Phone:</strong>{" "}
            <a href="tel:+2519 10 28 28 56 ">+2519 10 28 28 56 </a>
          </div>
          <div className="contact-item">
            <strong>🐙 GitHub:</strong>{" "}
            <a
              href="https://github.com/tamiruasbe"
              target="_blank"
              rel="noreferrer"
            >
              github.com/tamiruasbe
            </a>
          </div>
        </div>
        <div className="cta-group">
          <Link to="/contact" className="btn btn-primary">
            Let's Connect
          </Link>
          <a
            href={CV}
            download="My_Professional_CV.pdf"
            className="btn btn-secondary"
          >
            Get CV Document
          </a>
          <a
            href={EducationalDocuments}
            download="My_Educational_Documents.pdf"
            className="btn btn-secondary"
          >
            Get Educational Documents
          </a>
        </div>
      </div>
      <div className="hero-avatar-area">
        <div className="avatar-glow-ring">
          <img
            src={ProfilePic}
            alt="Developer Workspace"
            className="profile-img"
          />
        </div>
      </div>
    </div>
  );
}
