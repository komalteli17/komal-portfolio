import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <nav className="navbar">
        <div className="logo">
          Komal<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#certificates">Certificates</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="home">
        <div className="home-content">

          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Komal Teli</span>
          </h1>

          <h2>AI, Python & Full-Stack Developer</h2>

          <p className="description">
            BCA Graduate passionate about Artificial Intelligence,
            Machine Learning, Python and modern Web Development.
            I love building smart and meaningful digital solutions.
          </p>

          <div className="home-buttons">
            <a href="#projects" className="pink-button">
              View My Projects
            </a>

            <a
              href="/Komal-Teli-Resume.pdf"
              download
              className="blue-button"
            >
              Download Resume
            </a>

            <a href="#contact" className="pink-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/komalteli17"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/komal-teli-147062379/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

        </div>

        <div className="profile-area">
          <div className="profile-circle">
            <img
              src="/images/komal-photo.jpeg"
              alt="Komal Teli"
            />
          </div>

          <div className="profile-tag">
            AI • Python • Full-Stack
          </div>
        </div>
      </section>

      <section id="about" className="about section">

        <p className="section-label">ABOUT ME</p>

        <h2 className="section-title">
          I'm Komal, an <span>AI, Python & Full-Stack Developer.</span>
        </h2>

        <p className="about-text">
          I am a BCA graduate with a strong interest in Artificial
          Intelligence, Machine Learning, Python development and
          modern web technologies.
        </p>

        <p className="about-text">
          I enjoy building practical projects that solve real-world
          problems and continuously improving my technical skills.
          I am passionate about learning new technologies and
          creating innovative solutions.
        </p>

        <div className="about-cards" style={{ gridTemplateColumns: "1fr" }}>

          <div className="info-card pink-card">
            <div className="info-icon">🎓</div>
            <h3>Education</h3>
            <p>BCA Graduate</p>
          </div>

        </div>
      </section>

      <section id="certificates" className="certificates section">

        <p className="section-label">CERTIFICATES</p>

        <h2 className="section-title">
          My <span>Certificates</span>
        </h2>

        <div className="certificates-grid">

          <div className="certificate-card">
            <div>
              <h3>AI-Powered Software & System Design</h3>
              <p>Certificate of completion</p>
            </div>
            <a
              href="/certificates/ai-powered-software-design.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Certificate →
            </a>
          </div>

          <div className="certificate-card">
            <div>
              <h3>AI Prompting for Everyone</h3>
              <p>Certificate of completion</p>
            </div>
            <a
              href="/certificates/ai-prompting-for-everyone.png"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Certificate →
            </a>
          </div>

          <div className="certificate-card">
            <div>
              <h3>Generative AI</h3>
              <p>Certificate of completion</p>
            </div>
            <a
              href="/certificates/generative-ai.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Certificate →
            </a>
          </div>

          <div className="certificate-card">
            <div>
              <h3>Introduction to Generative AI</h3>
              <p>Certificate of completion</p>
            </div>
            <a
              href="/certificates/introduction-generative-ai.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Certificate →
            </a>
          </div>

          <div className="certificate-card">
            <div>
              <h3>Team Software Engineering with AI</h3>
              <p>Certificate of completion</p>
            </div>
            <a
              href="/certificates/team-software-engineering-ai.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Certificate →
            </a>
          </div>

          <div className="certificate-card">
            <div>
              <h3>TensorFlow Developer Professional Certificate</h3>
              <p>Certificate of completion</p>
            </div>
            <a
              href="/certificates/tensorflow-developer-professional-certificate.png"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Certificate →
            </a>
          </div>

        </div>
      </section>

      <section id="projects" className="projects section">

        <p className="section-label">MY PROJECTS</p>

        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <div className="projects-grid">

          <div className="project-card">
            <div className="project-top pink-bg">❤️</div>

            <h3>HeartGuard AI</h3>

            <p>
              Machine learning model that predicts heart disease from
              patient health data, served through a Flask web app.
              Achieved 86.41% accuracy using the KNN algorithm.
            </p>

            <div className="tech-tags">
              <span>Python</span>
              <span>Scikit-learn</span>
              <span>Pandas</span>
              <span>Flask</span>
            </div>

            <a
              href="https://github.com/komalteli17/HeartGuard-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

          <div className="project-card">
            <div className="project-top blue-bg">🤖</div>

            <h3>CareerPilot AI</h3>

            <p>
              AI-powered resume analyzer with PDF text extraction,
              resume scoring and job recommendations, using a local
              Llama 3.2 model through Ollama.
            </p>

            <div className="tech-tags">
              <span>Python</span>
              <span>Flask</span>
              <span>Ollama</span>
              <span>NLP</span>
            </div>

            <a
              href="https://github.com/komalteli17/CareerPilot-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

          <div className="project-card">
            <div className="project-top pink-bg">🌐</div>

            <h3>Language Learning Platform</h3>

            <p>
              Full-stack MERN platform for learning English through
              video-based lessons, with sentence-by-sentence
              English-to-Marathi translation for better
              understanding.
            </p>

            <div className="tech-tags">
              <span>React</span>
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
            </div>

            <a
              href="https://github.com/komalteli17/language-learning"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

          {/* TODO: replace the link below with the real GitHub repo */}
          <div className="project-card">
            <div className="project-top blue-bg">🗣️</div>

            <h3>MarathiEduAI</h3>

            <p>
              AI-powered educational platform for English-to-Marathi
              translation and dubbing, with features for teachers and
              students that make learning content accessible to
              Marathi-speaking learners.
            </p>

            <div className="tech-tags">
              <span>React</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            <a
              href="https://github.com/komalteli17"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

          {/* TODO: replace the link below with the real GitHub repo */}
          <div className="project-card">
            <div className="project-top pink-bg">🧭</div>

            <h3>VisNav</h3>

            <p>
              Autonomous visual navigation and 3D environment mapping
              using RGB images and depth maps, with voxel-based
              mapping and point cloud visualization in Habitat-Sim.
              (In progress)
            </p>

            <div className="tech-tags">
              <span>Python</span>
              <span>Open3D</span>
              <span>NumPy</span>
              <span>Meta Habitat</span>
            </div>

            <a
              href="https://github.com/komalteli17"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project →
            </a>
          </div>

        </div>
      </section>

      <section id="skills" className="skills section">

        <p className="section-label">MY SKILLS</p>

        <h2 className="section-title">
          Technologies I <span>Work With</span>
        </h2>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">🐍</div>
            <h3>Python</h3>
            <p>Programming & Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🤖</div>
            <h3>Artificial Intelligence</h3>
            <p>AI Applications</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🧠</div>
            <h3>Machine Learning</h3>
            <p>ML Models & Prediction</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">✨</div>
            <h3>Prompt Engineering</h3>
            <p>Generative AI & LLMs</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">📊</div>
            <h3>Pandas</h3>
            <p>Data Analysis</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔢</div>
            <h3>NumPy</h3>
            <p>Numerical Computing</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔬</div>
            <h3>Scikit-learn</h3>
            <p>Machine Learning Library</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🌐</div>
            <h3>HTML & CSS</h3>
            <p>Frontend Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚡</div>
            <h3>JavaScript</h3>
            <p>Web Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">⚛️</div>
            <h3>React.js</h3>
            <p>Frontend Applications</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔷</div>
            <h3>TypeScript</h3>
            <p>Typed JavaScript</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🎨</div>
            <h3>Tailwind CSS</h3>
            <p>Utility-first Styling</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🟢</div>
            <h3>Node.js & Express</h3>
            <p>Backend Development</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔥</div>
            <h3>Flask</h3>
            <p>Python Web Framework</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🎸</div>
            <h3>Django</h3>
            <p>Python Web Framework</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🔌</div>
            <h3>REST APIs</h3>
            <p>Backend Integration</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🗄️</div>
            <h3>SQL & MySQL</h3>
            <p>Database Management</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🍃</div>
            <h3>MongoDB</h3>
            <p>NoSQL Database</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">🐙</div>
            <h3>Git & GitHub</h3>
            <p>Version Control</p>
          </div>

          <div className="skill-card">
            <div className="skill-icon">💻</div>
            <h3>C / C++</h3>
            <p>Programming Fundamentals</p>
          </div>

        </div>
      </section>

      <section id="contact" className="contact section">

        <p className="section-label">CONTACT ME</p>

        <h2 className="section-title">
          Let's <span>Connect</span>
        </h2>

        <p className="contact-text">
          Feel free to connect with me for opportunities,
          collaborations or interesting projects.
        </p>

        <div className="contact-buttons">

          <a
            href="mailto:komalteli496@gmail.com"
            className="pink-button"
          >
            📧 Email
          </a>

          <a
            href="https://github.com/komalteli17"
            target="_blank"
            rel="noopener noreferrer"
            className="blue-button"
          >
            🐙 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/komal-teli-147062379/"
            target="_blank"
            rel="noopener noreferrer"
            className="pink-button"
          >
            💼 LinkedIn
          </a>

        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Komal Teli. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;