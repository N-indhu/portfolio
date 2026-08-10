import React from 'react';
import { Award, CheckCircle, ExternalLink, ShieldCheck, Bookmark } from 'lucide-react';
import './Certifications.css';

export default function Certifications() {
  const certifications = [
    {
      title: "Python Developer",
      issuer: "QSpiders",
      date: "2025",
      badgeType: "Professional Certification",
      skillsCovered: ["Python Core", "Object-Oriented Programming", "MySQL", "Web Development"],
      accentColor: "blue"
    },
    {
      title: "Claude.ai Fundamentals",
      issuer: "LinkedIn Learning",
      date: "2025",
      badgeType: "AI Certification",
      skillsCovered: ["Claude.ai API", "Prompt Engineering", "Conversational AI", "AI Workflows"],
      accentColor: "purple"
    },
    {
      title: "AI Fluency Fundamentals",
      issuer: "LinkedIn Learning",
      date: "2025",
      badgeType: "AI Certification",
      skillsCovered: ["Generative AI", "LLM Ecosystem", "AI Productivity", "Responsible AI"],
      accentColor: "cyan"
    },
    {
      title: "AI Frameworks & Tools",
      issuer: "LinkedIn Learning",
      date: "2025",
      badgeType: "Technical Certification",
      skillsCovered: ["AI Frameworks", "Prompt Design", "AI Tooling", "Application Integration"],
      accentColor: "pink"
    }
  ];

  return (
    <section id="certifications" className="certifications-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">06. CREDENTIALS</span>
          <h2 className="section-title">Professional Certifications</h2>
          <p className="section-subtitle">
            Industry-recognized credentials in Python Full Stack Development, Claude.ai, and AI Fluency.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="cert-card glass-panel">
              <div className="cert-top-row">
                <div className={`cert-icon-box ${cert.accentColor}`}>
                  <ShieldCheck size={26} />
                </div>
                <span className="cert-issuer-badge">{cert.issuer}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              
              <div className="cert-skills-list">
                {cert.skillsCovered.map((skill, idx) => (
                  <span key={idx} className="cert-skill-pill">
                    <CheckCircle size={13} className="cert-check" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>

              <div className="cert-footer">
                <div className="cert-verified">
                  <Bookmark size={14} className="bookmark-icon" />
                  <span>Verified Credential</span>
                </div>
                <span className="cert-year">{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
