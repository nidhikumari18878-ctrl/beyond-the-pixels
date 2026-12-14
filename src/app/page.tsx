import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";
import Universe from "@/components/Universe";
const navigation = [
  "WORK",
  "ABOUT",
  "EXPERIENCE",
  "SKILLS",
  "EDUCATION",
  "CONTACT",
];

export default function Home() {
  return (
    <main className="universe">
    <Universe />
    
      <div className="grain" />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-symbol">B.</span>
          <span>BEYOND THE PIXELS</span>
        </a>

        <div className="nav-links">
          {navigation.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>

        <a href="#contact" className="availability">
          <span className="status-dot" />
          AVAILABLE FOR WORK
        </a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            DIGITAL EXPERIENCE / 001
          </div>

          <h1>
            BEYOND
            <br />
            THE <span>PIXELS.</span>
          </h1>

          <p className="hero-description">
            I turn imagination into digital experiences.
            Exploring the intersection of design, code
            and technology.
          </p>

          <div className="hero-actions">
            <a href="#work" className="primary-button">
              EXPLORE MY WORLD
              <ArrowUpRight size={17} />
            </a>

            <a href="#about" className="secondary-button">
              DISCOVER MORE
              <ArrowDownRight size={17} />
            </a>
          </div>
        </div>

        <div className="universe-art" aria-label="Abstract glowing digital portal">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />

          <div className="portal">
            <div className="portal-core" />
          </div>

          <div className="portal-glow" />

          <span className="art-label art-label-top">
            FIG 01 / THE UNKNOWN
          </span>
          <span className="art-label art-label-bottom">
            BEYOND LIMITS — ∞
          </span>

          <span className="star star-one">✳</span>
          <span className="star star-two">✦</span>
          <span className="star star-three">✧</span>
        </div>

        <div className="hero-index">
          <span>01</span>
          <span className="index-line" />
          <span>04</span>
        </div>
      </section>

      <footer className="bottom-bar">
        <div className="scroll-indicator">
          <ArrowDown size={14} />
          SCROLL TO EXPLORE
        </div>

        <div className="bottom-center">
          DESIGNING WHAT DOESN'T EXIST YET.
        </div>

       
    <div className="social-links">
      <a href="https://github.com/nidhikumari18878-ctrl" aria-label="GitHub">GH</a>
      <a href="https://www.linkedin.com/in/nidhi-dubey-022246380/" aria-label="LinkedIn">IN</a>
      <a href="nidhikumari18878@" aria-label="Contact">
        <MoveUpRight size={17} />
      </a>
    </div>
      </footer>
      
<section className="projects-section" id="work">
  <div className="projects-heading">
    <p className="section-eyebrow">02 / SELECTED WORK</p>
    <h2>
      IDEAS INTO
      <br />
      <span>REALITY.</span>
    </h2>
    <p className="projects-description">
      A collection of digital experiments, creative visions
      and experiences built beyond the ordinary.
    </p>
  </div>

  <div className="projects-grid">
    <article className="project-card project-one">
    <a
  href="https://project-p-z9rh.onrender.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="project-live-link"
  >
  VIEW LIVE PROJECT ↗
</a>
      <span className="project-number">01 / WEB EXPERIENCE</span>
      <div className="project-visual">NEXUS<span>®</span></div>
      <div className="project-info">
        <h3>NEXTHIRE AI</h3>
        <p>AI-Powered Placement & Internship Tracker</p>
      </div>
    </article>

    <article className="project-card project-two">
    <a
  href="https://smart-society-uv1s.onrender.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="project-live-link"
>
  VIEW LIVE PROJECT ↗
</a>
      <span className="project-number">02 / CREATIVE DESIGN</span>
      <div className="project-visual">ÆTHER<span>✳</span></div>
      <div className="project-info">
        <h3>SMART SOCIETY</h3>
        <p>Society Management System</p>
      </div>
    </article>

    <article className="project-card project-three">
    <a
    href="https://3dmodel-1.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-live-link"
   >
  VIEW LIVE PROJECT ↗
</a>
      <span className="project-number">03 / INTERACTIVE ART</span>
      <div className="project-visual">ORBIT<span>∞</span></div>
      <div className="project-info">
        <h3>3D MODEL EXPERIENCE</h3>
        <p>Immersive 3D Animation & Experience</p>
      </div>
    </article>
     <article className="project-card project-one">
  <span className="project-number">04 / GAME DEVELOPMENT</span>
  <div className="project-visual">SNAKE<span>〰</span></div>
  <div className="project-info">
    <h3>SNAKE GAME</h3>
    <p>Classic arcade game experience</p>
  </div>
  <a
    href="https://nidhikumari18878-ctrl.github.io/snakegame/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-live-link"
  >
    PLAY GAME ↗
  </a>
</article>
<article className="project-card project-two">
  <span className="project-number">05 / GAME DEVELOPMENT</span>
  <div className="project-visual">TIC TAC TOE<span>✕</span></div>
  <div className="project-info">
    <h3>TIC TAC TOE</h3>
    <p>Interactive strategy game</p>
  </div>
  <a
    href="https://nidhikumari18878-ctrl.github.io/game-tic-tac-toe/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-live-link"
  >
    PLAY GAME ↗
  </a>
</article>
  </div>
 
</section>


<section className="about-section" id="about">
  <div className="about-topline">
    <span>03 / THE CREATOR</span>
    <span>COMPUTER SCIENCE & ENGINEERING</span>
  </div>

  <div className="about-content">
    <div className="about-heading">
      <p className="section-eyebrow">A LITTLE ABOUT ME</p>
      <h2>
        BUILDING WITH
        <br />
        <span>PURPOSE.</span>
      </h2>
    </div>

    <div className="about-description">
      <p>
        I'm a second-year Computer Science and Engineering
        student at Nalanda College of Engineering, with a
        strong academic foundation and a passion for building
        practical solutions through technology.
      </p>

      <p>
        With a 9.1 CGPA and college topper achievements in
        both first and second semesters, I'm continuously
        exploring Full-Stack Development, problem-solving
        and AI-powered applications. I enjoy turning ideas
        into functional projects using Node.js, Express.js,
        MongoDB and modern web technologies.
      </p>

      <span className="about-signature">
        LEARN. BUILD. EVOLVE.
      </span>
    </div>
  </div>
</section>



<section className="experience-section" id="experience">
  <div className="experience-header">
    <p className="section-eyebrow">04 / THE JOURNEY</p>
    <h2>
      LEARN.
      <br />
      <span>BUILD. GROW.</span>
    </h2>
    <p className="experience-intro">
      My journey as a Computer Science student —
      learning new technologies and turning knowledge
      into practical projects.
    </p>
  </div>

  <div className="experience-list">
    <article className="experience-item">
      <span className="experience-index">01</span>
      <div>
        <p className="experience-type">ACADEMIC JOURNEY</p>
        <h3>B.TECH — COMPUTER SCIENCE</h3>
        <p>
          Pursuing Computer Science and Engineering at
          Nalanda College of Engineering, Chandi.
          Achieved a 9.1 CGPA and topped both first
          and second semesters.
        </p>
      </div>
      <span className="experience-year">2025 – NOW</span>
    </article>

    <article className="experience-item">
      <span className="experience-index">02</span>
      <div>
        <p className="experience-type">PROJECT DEVELOPMENT</p>
        <h3>FULL-STACK APPLICATIONS</h3>
        <p>
          Built NextHire AI, an AI-powered placement
          tracker, and Smart Society, a society
          management system using Node.js, Express.js
          and MongoDB.
        </p>
      </div>
      <span className="experience-year">PROJECTS</span>
    </article>

    <article className="experience-item">
      <span className="experience-index">03</span>
      <div>
        <p className="experience-type">TECHNICAL TRAINING</p>
        <h3>FULL-STACK DEVELOPMENT</h3>
        <p>
          Completed a one-month Full Stack Development
          training program at Flikt Technology Web Solutions.
        </p>
      </div>
      <span className="experience-year">2025 – 2026</span>
    </article>

    <article className="experience-item">
      <span className="experience-index">04</span>
      <div>
        <p className="experience-type">WEB DEVELOPMENT COURSE</p>
        <h3>GATEMATE LEARNING</h3>
        <p>
          Completed a 15-day Web Development course
          covering HTML, CSS, JavaScript, PHP,
          MySQL and full-stack project development.
        </p>
      </div>
      <span className="experience-year">2026</span>
    </article>

    <article className="experience-item">
      <span className="experience-index">05</span>
      <div>
        <p className="experience-type">CLOUD COMPUTING</p>
        <h3>NPTEL — IIT KHARAGPUR</h3>
        <p>
          Completed the 12-week Cloud Computing course
          with an Elite certificate and an overall score
          of 87%.
        </p>
      </div>
      <span className="experience-year">2026</span>
    </article>
  </div>
</section>


<section className="skills-section" id="skills">
  <div className="skills-header">
    <p className="section-eyebrow">05 / MY TOOLKIT</p>
    <h2>
      BUILT ON
      <br />
      <span>FOUNDATIONS.</span>
    </h2>
    <p className="skills-intro">
      Technologies, programming languages and core concepts
      I'm learning and using to build practical solutions.
    </p>
  </div>

  <div className="skills-grid">
    <article className="skill-card">
      <span>01 / PROGRAMMING</span>
      <h3>C · C++ · Python</h3>
      <p>Java · SQL</p>
    </article>

    <article className="skill-card">
      <span>02 / FRONTEND</span>
      <h3>HTML5 · CSS</h3>
      <p>JavaScript · Tailwind CSS</p>
    </article>

    <article className="skill-card">
      <span>03 / BACKEND</span>
      <h3>Node.js</h3>
      <p>Express.js · Server-side development</p>
    </article>

    <article className="skill-card">
      <span>04 / DATABASE</span>
      <h3>MongoDB</h3>
      <p>Mongoose · Database management</p>
    </article>

    <article className="skill-card">
      <span>05 / PYTHON LIBRARIES</span>
      <h3>NumPy · Pandas</h3>
      <p>Matplotlib · OpenCV</p>
    </article>

    <article className="skill-card">
      <span>06 / TOOLS & CONCEPTS</span>
      <h3>Git · GitHub · VS Code</h3>
      <p>DSA · OOP · Operating Systems</p>
    </article>
  </div>
</section>



<section className="education-section" id="education">
  <div className="education-header">
    <p className="section-eyebrow">06 / THE FOUNDATION</p>
    <h2>
      LEARNING
      <br />
      <span>NEVER STOPS.</span>
    </h2>
    <p>
      A journey built on curiosity, consistency
      and a commitment to continuous growth.
    </p>
  </div>

  <div className="credentials-grid">
    <div className="credential-column">
      <p className="credential-label">01 / EDUCATION</p>

      <article className="credential-card">
        <span className="credential-status">CURRENTLY PURSUING</span>
        <h3>BACHELOR OF TECHNOLOGY</h3>
        <p>Nalanda College of Engineering, Chandi, Bihar</p>
        <p>Computer Science and Engineering</p>
        <p>Second Year · CGPA: 9.1/10</p>
        <span className="credential-year">EXPECTED 2029</span>
      </article>

      <article className="credential-card">
        <span className="credential-status">HIGHER SECONDARY</span>
        <h3>CLASS XII</h3>
        <p>Jawahar Lal Nehru College, Dehri-on-Sone</p>
        <p>Percentage: 87.6%</p>
        <span className="credential-year">2022 – 2024</span>
      </article>

      <article className="credential-card">
        <span className="credential-status">SECONDARY EDUCATION</span>
        <h3>CLASS X</h3>
        <p>P.P.C.M. Vidyalaya, Amjhore, Rohtas</p>
        <p>Percentage: 89.6%</p>
        <span className="credential-year">2021 – 2022</span>
      </article>
    </div>

    <div className="credential-column">
      <p className="credential-label">02 / ACADEMIC ACHIEVEMENTS</p>

      <article className="credential-card">
        <span className="credential-status">ACADEMIC EXCELLENCE</span>
        <h3>COLLEGE TOPPER</h3>
        <p>First and Second Semester · B.Tech CSE</p>
        <span className="credential-year">CGPA 9.1 / 10</span>
      </article>

      <article className="credential-card">
        <span className="credential-status">ACADEMIC HIGHLIGHT</span>
        <h3>PERFECT SCORE</h3>
        <p>100/100 in Mathematics</p>
        <p>99/100 in Science · Secondary Examination</p>
        <span className="credential-year">CLASS X</span>
      </article>

     
<div>
  <p className="credential-label">03 / CERTIFICATIONS & TRAINING</p>

  <article className="credential-card">
    <span className="credential-status">ELITE CERTIFICATION</span>
    <h3>CLOUD COMPUTING</h3>
    <p>NPTEL · IIT Kharagpur</p>
    <p>Consolidated Score: 87%</p>
    <span className="credential-year">JUL – OCT 2026</span>
  </article>

  <article className="credential-card">
    <span className="credential-status">TRAINING PROGRAM</span>
    <h3>FULL STACK DEVELOPMENT</h3>
    <p>Flikt Technology Web Solutions</p>
    <p>One-Month Training Program</p>
    <span className="credential-year">DEC 2025 – JAN 2026</span>
  </article>

  <article className="credential-card">
    <span className="credential-status">COURSE COMPLETION</span>
    <h3>WEB DEVELOPMENT</h3>
    <p>GateMate Learning Private Limited</p>
    <p>15-Day Course · HTML, CSS, JavaScript, PHP & MySQL</p>
    <span className="credential-year">SEPTEMBER 2026</span>
  </article>
</div>

    </div>
  </div>
</section>



<section className="contact-section" id="contact">
  <p className="section-eyebrow">07 / LET'S CONNECT</p>

  <div className="contact-content">
    <h2>
      LET'S BUILD
      <br />
      <span>SOMETHING GREAT.</span>
    </h2>

    <p>
      I'm always open to connecting with developers,
      exploring opportunities, collaborating on ideas
      and building meaningful projects.
      Let's connect and create something impactful.
    </p>

    <a
      href="nidhikumari18878@gmail.com"
      className="contact-button"
    >
      GET IN TOUCH
      <MoveUpRight size={18} />
    </a>

    <a
      href="/resume.pdf"
      download="Nidhi_Kumari_Resume.pdf"
      className="resume-button"
    >
      DOWNLOAD RESUME
      <ArrowDown size={18} />
    </a>
  </div>

  <div className="contact-bottom">
    <span>BEYOND THE PIXELS © 2026</span>
    <span>BUILT WITH CREATIVITY & CODE</span>
    <span>ALWAYS LEARNING — ∞</span>
  </div>
</section>




    </main>
  );
}
