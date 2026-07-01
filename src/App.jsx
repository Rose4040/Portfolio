import "./App.css";
import photo from "./assets/img.png";

export default function App() {
  return (
    <div className="container">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Info about me</h2>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>Hi, I'm</h1>
          <h2>Rosemariya Roy</h2>
          <p>Full Stack Developer | AI & ML </p>
        </div>

        <img src={photo} alt="Rosemariya Roy" className="photo" />
      </section>

      {/* About */}
      <section className="card" id="about">
        <h2>About Me</h2>
        <p>
          Passionate Full Stack Developer interested in AI, Machine Learning,
          React, Django and solving real-world problems through technology.
        </p>
      </section>

      {/* Skills */}
      <section className="card" id="skills">
        <h2>Skills</h2>

        <div className="skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>Python</span>
          <span>Django</span>
          <span>HTML</span>
          <span>CSS</span>
        </div>
      </section>

      {/* Projects */}
      <section className="card" id="projects">
  <h2>Featured Projects</h2>

  <div className="project-grid">

    <div className="project-card">
      <div className="project-icon"></div>
      <h3>AI-Based Insider Threat Detection</h3>
      <p>
        AI model that analyzes employee behaviour patterns to identify
        potential insider threats using machine learning.
      </p>

      <div className="tags">
        <span>Python</span>
        <span>AI</span>
        <span>Machine Learning</span>
      </div>
    </div>

    <div className="project-card">
      <div className="project-icon"></div>
      <h3>Smart Study Planner</h3>
      <p>
        Helps students organize daily, weekly and monthly study plans while
        tracking their learning progress.
      </p>

      <div className="tags">
        <span>JavaScript</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>
    </div>

    <div className="project-card">
      <div className="project-icon"></div>
      <h3>Authentication System</h3>
      <p>
        Secure Django authentication system with REST APIs supporting
        registration, login and user management.
      </p>

      <div className="tags">
        <span>Django</span>
        <span>REST API</span>
        <span>Python</span>
      </div>
    </div>

    <div className="project-card">
      <div className="project-icon"></div>
      <h3>Image to PDF Converter</h3>
      <p>
        Simple web application for converting multiple images into a single
        PDF quickly and efficiently.
      </p>

      <div className="tags">
        <span>Python</span>
        <span>Automation</span>
      </div>
    </div>

    <div className="project-card">
      <div className="project-icon"></div>
      <h3>Personal Portfolio</h3>
      <p>
        Responsive portfolio website built using React featuring modern UI,
        animations and project showcase.
      </p>

      <div className="tags">
        <span>React</span>
        <span>CSS</span>
      </div>
    </div>

    <div className="project-card">
      <div className="project-icon"></div>
      <h3>Joke generator</h3>
      <p>
        JavaScript and api key project developed to strengthen programming fundamentals
        and frontend development skills.
      </p>

      <div className="tags">
        <span>JavaScript</span>
      </div>
    </div>

  </div>
</section>

      {/* Contact */}
    <div className="contact-buttons" id="contact">
  <a
    className="contact-btn"
    href="https://www.linkedin.com/in/rosemariya-roy-075435338"
    target="_blank"
    rel="noopener noreferrer"
  >
    LinkedIn
  </a>

  <a
    className="contact-btn"
    href="https://github.com/Rose4040"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub
  </a>

  <a
    className="contact-btn"
    href="mailto:royrosemariya547@gmail.com"
  >
    Email
  </a>
</div>
    </div>
  );
}