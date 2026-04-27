import "./App.css";
import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [section, setSection] = useState("home");

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>My Portfolio</h2>

        <div className="nav-links">
          <button onClick={() => setSection("home")}>Home</button>
          <button onClick={() => setSection("projects")}>Projects</button>
          <button onClick={() => setSection("contact")}>Contact</button>

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light 🌞" : "Dark 🌙"}
          </button>
        </div>
      </nav>

      {/* HOME */}
      {section === "home" && (
        <motion.section
          className="section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Hi, I'm Karthikeya 👋</h1>
          <p>Frontend Developer | React | AI Enthusiast</p>
        </motion.section>
      )}

      {/* PROJECTS */}
      {section === "projects" && (
        <motion.section
          className="section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>Projects</h2>

          <div className="card">
            <h3>Resume Builder</h3>
            <p>React + PDF + AI Resume Generator</p>
          </div>

          <div className="card">
            <h3>AI Resume Generator</h3>
            <p>Smart skill extraction from job descriptions</p>
          </div>
        </motion.section>
      )}

      {/* CONTACT */}
      {section === "contact" && (
        <motion.section
          className="section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>Contact</h2>
          <p>Email: yourmail@gmail.com</p>
          <p>GitHub: github.com/yourprofile</p>
        </motion.section>
      )}

    </div>
  );
}

export default App;