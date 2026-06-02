import "./styles.css";

function App() {
  const skills = [
    "Java",
    "Python",
    "C",
    "JavaScript",
    "SQL",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "React.js",
    "Spring Boot",
    "REST APIs",
    "MySQL",
    "AWS Basics"
  ];

  const projects = [
    {
      title: "Task Management Application",
      tech: "MERN Stack",
      desc: "JWT Authentication and responsive task management platform."
    },
    {
      title: "Student Data Management",
      tech: "Spring + OracleDB",
      desc: "Student records management with authentication."
    },
    {
      title: "Personal Portfolio",
      tech: "React + CSS",
      desc: "Responsive portfolio website."
    }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="logo">MK</div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <h1>MANOJ KUMAR</h1>

          <h3>Computer Science Student</h3>

          <p>
            Passionate about software development,
            problem solving and building scalable
            applications using Java, Spring Boot and
            modern web technologies.
          </p>

          <div className="buttons">
            <a href="/resume.pdf" className="btn">
              Download Resume
            </a>

            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div>
          <img
            src="/profile.jpg"
            alt="Manoj"
            className="profile"
          />
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h2>8.6</h2>
          <p>CGPA</p>
        </div>

        <div className="stat-card">
          <h2>1</h2>
          <p>Internship</p>
        </div>

        <div className="stat-card">
          <h2>3</h2>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h2>5+</h2>
          <p>Certificates</p>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          A detail-oriented and motivated Computer
          Science student with strong foundations in
          software engineering, object-oriented
          programming and web development.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Technical Skills</h2>

        <div className="grid">
          {skills.map((skill) => (
            <div className="card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Experience</h2>

        <div className="experience-card">
          <h3>Web Development Intern</h3>

          <h4>Motion Cut</h4>

          <p>Feb 2025 - Apr 2025</p>

          <ul>
            <li>
              Developed responsive web interfaces
              using HTML, CSS and JavaScript.
            </li>

            <li>
              Improved user experience through
              optimized UI components.
            </li>

            <li>
              Worked with Git and Agile workflow.
            </li>
          </ul>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <h3>{project.title}</h3>

              <h4>{project.tech}</h4>

              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Education</h2>

        <div className="timeline">
          <div>
            <h3>Raghu Engineering College</h3>
            <p>B.Tech CSE</p>
            <p>CGPA: 8.6</p>
          </div>

          <div>
            <h3>Sri Chaitanya Jr College</h3>
            <p>Intermediate MPC - 89%</p>
          </div>

          <div>
            <h3>BBV High School</h3>
            <p>SSC - 95%</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Certifications</h2>

        <div className="grid">
          <div className="card">AWS Cloud Foundations</div>
          <div className="card">Programming in Java</div>
          <div className="card">Python for Data Science</div>
          <div className="card">IBM Python</div>
          <div className="card">SQL Database Management</div>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>Email: manojpilli6954@gmail.com</p>
        <p>Phone: 8978086954</p>
        <p>Location: Visakhapatnam, Andhra Pradesh</p>
      </section>

      <footer>
        © 2026 Manoj Kumar
      </footer>
    </>
  );
}

export default App;