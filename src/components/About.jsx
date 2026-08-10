import React from 'react';
import { User, Code2, Database, Brain, Sparkles, Languages, MapPin, CheckCircle2, GraduationCap } from 'lucide-react';
import './About.css';

export default function About() {
  const highlights = [
    {
      icon: <Code2 size={24} className="hl-icon blue" />,
      title: "Python Full Stack Development",
      description: "Building responsive, end-to-end web applications with Python backend frameworks (Django, Flask) and modern frontend interfaces."
    },
    {
      icon: <Database size={24} className="hl-icon purple" />,
      title: "Database Engineering",
      description: "Designing, structuring, and optimizing relational databases with MySQL and PostgreSQL using efficient queries, joins, and constraints."
    },
    {
      icon: <Brain size={24} className="hl-icon cyan" />,
      title: "AI Integration & Prompt Engineering",
      description: "Leveraging Claude.ai API, Generative AI tools, and advanced prompt engineering to build intelligent, context-aware web tools."
    },
    {
      icon: <Sparkles size={24} className="hl-icon pink" />,
      title: "Clean Code & Collaboration",
      description: "Committed to writing readable, maintainable code, adhering to OOP principles, version control with Git/GitHub, and team synergy."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">01. ABOUT ME</span>
          <h2 className="section-title">Driven by Innovation & Clean Code</h2>
          <p className="section-subtitle">
            A concise overview of my background, technical focus, and passion for software development.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Bio Card */}
          <div className="about-bio-card glass-panel">
            <div className="bio-header">
              <div className="avatar-img-wrapper">
                <img src="/indhu_photo.jpg" alt="INDHU N" className="avatar-photo" />
              </div>
              <div>
                <h3 className="bio-name">INDHU N</h3>
                <span className="bio-title">Full Stack Developer Intern @ QSpiders</span>
              </div>
            </div>

            <p className="bio-paragraph">
              I am an aspiring <strong>Python Full Stack Developer</strong> based in <strong>Chennai</strong> with a solid foundation in computer science principles, database design, and modern frontend technologies. Certified in <strong>Claude.ai</strong> and <strong>AI Fluency Fundamentals</strong> via LinkedIn Learning.
            </p>

            <p className="bio-paragraph">
              My hands-on experience includes developing full-stack web applications using <strong>Python (Django/Flask), HTML, CSS, JavaScript, React.js, and MySQL</strong>. I thrive on translating real-world problems into clean, scalable, and responsive software solutions while maintaining a commitment to continuous learning and teamwork.
            </p>

            <div className="bio-meta-list">
              <div className="meta-item">
                <MapPin size={18} className="meta-icon" />
                <div>
                  <span className="meta-label">Location:</span>
                  <span className="meta-value">Chennai, Tamil Nadu</span>
                </div>
              </div>

              <div className="meta-item">
                <GraduationCap size={18} className="meta-icon" />
                <div>
                  <span className="meta-label">Education:</span>
                  <span className="meta-value">B.E. CSE (2022–2026)</span>
                </div>
              </div>

              <div className="meta-item">
                <Languages size={18} className="meta-icon" />
                <div>
                  <span className="meta-label">Languages Spoken:</span>
                  <span className="meta-value">English, Telugu, Tamil</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Highlights Cards */}
          <div className="about-highlights">
            {highlights.map((hl, index) => (
              <div key={index} className="highlight-card glass-panel">
                <div className="hl-header">
                  {hl.icon}
                  <h4 className="hl-title">{hl.title}</h4>
                </div>
                <p className="hl-desc">{hl.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
