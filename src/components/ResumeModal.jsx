import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, CheckCircle, Briefcase, GraduationCap, Award } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import './ResumeModal.css';

export default function ResumeModal({ onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="resume-modal-card glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-top-bar no-print">
          <div className="bar-info">
            <span className="bar-tag">INDHU_N_RESUME.pdf</span>
            <span className="bar-status">ATS Ready • Verified Content</span>
          </div>

          <div className="bar-actions">
            <button className="gradient-btn btn-sm" onClick={handlePrint}>
              <Printer size={16} />
              <span>Print / Download PDF</span>
            </button>

            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable ATS Resume Document */}
        <div className="ats-resume-paper">
          <header className="ats-header">
            <h1 className="ats-name">INDHU N</h1>
            <p className="ats-role">Python Full Stack Developer</p>
            <div className="ats-contact-line">
              <span>Chennai, India</span> | <span>+91 9391875435</span> | <span>indhunimmanapalli@gmail.com</span>
            </div>
            <div className="ats-contact-line">
              <span>LinkedIn: linkedin.com/in/n-indhu-1a4804373</span> | <span>GitHub: github.com/N-indhu</span>
            </div>
          </header>

          <section className="ats-section">
            <h2 className="ats-sec-title">PROFESSIONAL SUMMARY</h2>
            <p className="ats-text">
              Aspiring Python Developer with expertise in HTML, CSS, Python, and MySQL. Proficient in building responsive, real-world web applications with clean code. Certified in Claude.ai and AI Fluency Fundamentals via LinkedIn Learning. Committed to continuous learning, teamwork, and delivering scalable, impactful software solutions.
            </p>
          </section>

          <section className="ats-section">
            <h2 className="ats-sec-title">TECHNICAL SKILLS</h2>
            <ul className="ats-list">
              <li><strong>Programming:</strong> Python</li>
              <li><strong>Frontend:</strong> HTML, CSS, JavaScript, React.js</li>
              <li><strong>Frameworks:</strong> Django, Flask</li>
              <li><strong>Database:</strong> MySQL, PostgreSQL</li>
              <li><strong>AI & Tools:</strong> Claude.ai, Generative AI, Prompt Engineering, AI Fluency Fundamentals</li>
              <li><strong>Tools & Platforms:</strong> VS Code, IDLE, GitHub, MySQL Workbench</li>
            </ul>
          </section>

          <section className="ats-section">
            <h2 className="ats-sec-title">WORK EXPERIENCE</h2>
            <div className="ats-item">
              <div className="ats-item-header">
                <strong>Python Full Stack Developer Intern</strong>
                <span>October 2025 – Present</span>
              </div>
              <div className="ats-sub">QSpiders | Chennai, India</div>
              <ul className="ats-bullets">
                <li>Built a dynamic website using HTML, CSS, JavaScript, Python and MySQL.</li>
                <li>Used JavaScript for form validation and interactivity.</li>
                <li>Integrated frontend with backend APIs.</li>
                <li>Designed and optimized MySQL databases.</li>
                <li>Wrote SQL queries using joins, subqueries, and constraints.</li>
                <li>Gained hands-on experience in object-oriented programming, real-time project development, and database management.</li>
              </ul>
            </div>
          </section>

          <section className="ats-section">
            <h2 className="ats-sec-title">PROJECTS</h2>
            <div className="ats-item">
              <div className="ats-item-header">
                <strong>Online Book Store Web Application</strong>
                <span>Python, Flask/Django, HTML, CSS, JavaScript, MySQL</span>
              </div>
              <ul className="ats-bullets">
                <li>Developed a full-stack web application using Python (Flask/Django), HTML, CSS, JavaScript, and MySQL.</li>
                <li>Implemented user authentication and CRUD operations for managing books and orders.</li>
                <li>Integrated backend logic with frontend templates.</li>
                <li>Implemented proper form validation.</li>
                <li>Designed a responsive user interface.</li>
                <li>Used Git and GitHub for version control.</li>
              </ul>
            </div>

            <div className="ats-item">
              <div className="ats-item-header">
                <strong>AI-Powered Chatbot using Claude.ai API</strong>
                <span>Python, HTML, CSS, JavaScript, Claude.ai API</span>
              </div>
              <ul className="ats-bullets">
                <li>Built an intelligent chatbot interface integrating Claude.ai API using Python and HTML/CSS/JavaScript.</li>
                <li>Applied prompt engineering techniques to create effective AI prompts.</li>
                <li>Implemented responsive chat UI.</li>
                <li>Added real-time response handling and conversation history.</li>
                <li>Explored responsible AI usage and best practices.</li>
              </ul>
            </div>

            <div className="ats-item">
              <div className="ats-item-header">
                <strong>AI-Assisted Resume Screener</strong>
                <span>Python, Generative AI, MySQL, HTML, CSS, JavaScript</span>
              </div>
              <ul className="ats-bullets">
                <li>Developed a resume screening tool using Python and generative AI frameworks.</li>
                <li>Matched candidates to job descriptions.</li>
                <li>Designed prompts to extract key skills and qualifications.</li>
                <li>Integrated MySQL for candidate data storage.</li>
                <li>Built a frontend dashboard using HTML, CSS, and JavaScript for HR interaction.</li>
              </ul>
            </div>
          </section>

          <section className="ats-section">
            <h2 className="ats-sec-title">EDUCATION</h2>
            <div className="ats-item">
              <div className="ats-item-header">
                <strong>B.E. Computer Science and Engineering</strong>
                <span>2022 – 2026</span>
              </div>
              <div className="ats-sub">Thangavelu Engineering College | CGPA: 8.1</div>
            </div>

            <div className="ats-item">
              <div className="ats-item-header">
                <strong>HSC (Class XII)</strong>
                <span>2022</span>
              </div>
              <div className="ats-sub">Chennai Senior Secondary School | Percentage: 85%</div>
            </div>

            <div className="ats-item">
              <div className="ats-item-header">
                <strong>SSLC (Class X)</strong>
                <span>2020</span>
              </div>
              <div className="ats-sub">Sri Padmavathi English Medium High School | Percentage: 80%</div>
            </div>
          </section>

          <section className="ats-section">
            <h2 className="ats-sec-title">CERTIFICATIONS</h2>
            <ul className="ats-list">
              <li>Python Developer – QSpiders</li>
              <li>Claude.ai Fundamentals – LinkedIn Learning</li>
              <li>AI Fluency Fundamentals – LinkedIn Learning</li>
              <li>AI Frameworks & Tools – LinkedIn Learning</li>
            </ul>
          </section>

          <section className="ats-section">
            <h2 className="ats-sec-title">LANGUAGES</h2>
            <p className="ats-text">Telugu (Native), English (Professional), Tamil (Conversational)</p>
          </section>
        </div>
      </div>
    </div>
  );
}
