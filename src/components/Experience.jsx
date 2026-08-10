import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Code2, ArrowUpRight } from 'lucide-react';
import './Experience.css';

export default function Experience() {
  const experiences = [
    {
      role: "Python Full Stack Developer Intern",
      company: "QSpiders",
      period: "October 2025 – Present",
      location: "Chennai, India",
      type: "Internship",
      responsibilities: [
        "Built a dynamic, responsive web application using HTML, CSS, JavaScript, Python, and MySQL.",
        "Implemented robust JavaScript client-side form validation and interactive UI elements.",
        "Integrated responsive frontend templates with Python backend APIs for smooth data exchange.",
        "Designed, normalized, and optimized relational MySQL databases for high data integrity.",
        "Wrote complex SQL queries utilizing INNER/LEFT JOINs, nested subqueries, and table constraints.",
        "Gained hands-on expertise in Object-Oriented Programming (OOP), real-time project architecture, and database administration."
      ],
      technologies: ["Python", "JavaScript", "HTML5", "CSS3", "MySQL", "REST APIs", "OOP", "Git"]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">03. WORK EXPERIENCE</span>
          <h2 className="section-title">Industry Experience</h2>
          <p className="section-subtitle">
            Hands-on professional internship experience in full stack web development and database engineering.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-card glass-panel">
              <div className="timeline-marker">
                <div className="marker-icon">
                  <Briefcase size={20} />
                </div>
                {index !== experiences.length - 1 && <div className="marker-line"></div>}
              </div>

              <div className="timeline-content">
                <div className="timeline-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="company-row">
                      <span className="exp-company">{exp.company}</span>
                      <span className="exp-badge">{exp.type}</span>
                    </div>
                  </div>

                  <div className="exp-meta">
                    <div className="meta-pill">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="meta-pill">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="exp-body">
                  <h4 className="body-heading">Key Responsibilities & Key Accomplishments:</h4>
                  <ul className="resp-list">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="resp-item">
                        <CheckCircle size={16} className="resp-icon" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="tech-stack-row">
                    <span className="stack-label">Tech Stack:</span>
                    <div className="stack-pills">
                      {exp.technologies.map((tech, i) => (
                        <span key={i} className="tech-pill">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
