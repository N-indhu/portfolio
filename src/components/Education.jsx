import React from 'react';
import { GraduationCap, Award, Calendar, School, CheckCircle2 } from 'lucide-react';
import './Education.css';

export default function Education() {
  const educationList = [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Thangavelu Engineering College",
      period: "2022 – 2026",
      scoreType: "CGPA",
      score: "8.1",
      highlights: [
        "Focused on Object-Oriented Programming, Database Systems, Web Development, and Algorithms.",
        "Active member of Technical Coding Clubs and Full Stack Workshops.",
        "Consistently maintained an excellent academic record of 8.1 CGPA."
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Chennai Senior Secondary School",
      period: "2022",
      scoreType: "Percentage",
      score: "85%",
      highlights: [
        "Specialized in Mathematics and Computer Science stream.",
        "Demonstrated strong analytical problem solving and logical reasoning capabilities."
      ]
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Sri Padmavathi English Medium High School",
      period: "2020",
      scoreType: "Percentage",
      score: "80%",
      highlights: [
        "Completed secondary education with distinction in Science and Mathematics.",
        "Participated in school science exhibitions and technical quiz competitions."
      ]
    }
  ];

  return (
    <section id="education" className="education-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">05. ACADEMIC BACKGROUND</span>
          <h2 className="section-title">Education & Academic Journey</h2>
          <p className="section-subtitle">
            A chronological timeline of my academic degrees, institutions, and achievements.
          </p>
        </div>

        <div className="vertical-timeline">
          {educationList.map((edu, index) => (
            <div key={index} className="edu-timeline-item">
              <div className="edu-marker">
                <div className="marker-cap">
                  <GraduationCap size={22} />
                </div>
                {index !== educationList.length - 1 && <div className="edu-line"></div>}
              </div>

              <div className="edu-card glass-panel">
                <div className="edu-card-header">
                  <div>
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <div className="inst-row">
                      <School size={16} className="inst-icon" />
                      <span className="edu-institution">{edu.institution}</span>
                    </div>
                  </div>

                  <div className="edu-badges">
                    <div className="edu-year-pill">
                      <Calendar size={14} />
                      <span>{edu.period}</span>
                    </div>
                    <div className="edu-score-pill">
                      <Award size={14} className="award-icon" />
                      <span>{edu.scoreType}: <strong>{edu.score}</strong></span>
                    </div>
                  </div>
                </div>

                <ul className="edu-highlights-list">
                  {edu.highlights.map((hl, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={15} className="check-bullet" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
