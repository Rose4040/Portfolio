import "./App.css";
import { useState } from "react";
import photo from "./assets/lotus.jpg";

export default function App() {
  const [section, setSection] = useState("about");

  return (
    <>
      <div className="about">
        <h1>Rosemariya Roy</h1>
        <img
          src={photo}
          alt="Rosemariya Roy"
          className="photo"
        />
      </div>

      <div className="content">
        <button onClick={() => setSection("about")}>About</button>
        <button onClick={() => setSection("skills")}>Skills</button>
        <button onClick={() => setSection("projects")}>Projects</button>
        <button onClick={() => setSection("contact")}>Contact</button>
      </div>

      <div className="nav">
        {section === "about" && (
          <div>
            <h2>About</h2>
            <ul>
              <li>Full-stack Developer</li>
            </ul>
          </div>
        )}

        {section === "skills" && (
          <div>
            <h2>Skills</h2>
            <ul>
              <li>React</li>
              <li>Django</li>
              <li>JavaScript</li>
            </ul>
          </div>
        )}

        {section === "projects" && (
          <div>
            <h2>Projects</h2>
            <ul>
              <li>Portfolio Website</li>
              <li>Student Management System</li>
            </ul>
          </div>
        )}
        {section === "contact" && (
          <div>
            <h2>Contact</h2>
            <div className="btn">
              <button>LinkedIn</button>
              <button>Github</button>
              <button>Gmail</button>
            </div>
          </div>
        )}


      </div>
    </>
  );
}