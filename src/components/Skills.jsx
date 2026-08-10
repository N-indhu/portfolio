import React from 'react';
import { Layout, Server, Database, Bot, Wrench, CheckCircle } from 'lucide-react';
import './Skills.css';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      category: "Frontend",
      icon: <Layout size={22} className="cat-icon blue" />,
      skills: [
        { name: "HTML", badge: "Semantic & Accessible", type: "Core" },
        { name: "CSS", badge: "Flexbox, Grid, Glassmorphism", type: "Core" },
        { name: "JavaScript", badge: "ES6+, DOM, Validation", type: "Proficient" },
        { name: "React.js", badge: "Hooks, SPA, Component Arch", type: "Hands-on" },
      ]
    },
    {
      title: "Backend Development",
      category: "Backend",
      icon: <Server size={22} className="cat-icon purple" />,
      skills: [
        { name: "Python", badge: "OOP, Data Structures, APIs", type: "Primary Skill" },
        { name: "Django", badge: "ORM, MVT, REST Architecture", type: "Framework" },
        { name: "Flask", badge: "Microservices & Light APIs", type: "Framework" },
      ]
    },
    {
      title: "Database Engineering",
      category: "Database",
      icon: <Database size={22} className="cat-icon cyan" />,
      skills: [
        { name: "MySQL", badge: "Joins, Subqueries, Constraints", type: "Database" },
        { name: "PostgreSQL", badge: "Relational Design & Schema", type: "Database" },
      ]
    },
    {
      title: "AI & Innovation Tools",
      category: "AI & Tools",
      icon: <Bot size={22} className="cat-icon pink" />,
      skills: [
        { name: "Claude.ai", badge: "API Integration & Workflows", type: "Certified" },
        { name: "Generative AI", badge: "LLM Frameworks & Chatbots", type: "Certified" },
        { name: "Prompt Engineering", badge: "Context Structuring & Optimization", type: "Applied Skill" },
        { name: "AI Fluency Fundamentals", badge: "LinkedIn Learning Certification", type: "Certified" },
      ]
    },
    {
      title: "Development Tools & Platforms",
      category: "Development Tools",
      icon: <Wrench size={22} className="cat-icon green" />,
      skills: [
        { name: "VS Code", badge: "Primary IDE & Extensions", type: "Tool" },
        { name: "IDLE", badge: "Python Scripting Environment", type: "Tool" },
        { name: "GitHub", badge: "Version Control & Repositories", type: "Platform" },
        { name: "MySQL Workbench", badge: "Schema Design & Querying", type: "Platform" },
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">02. TECHNICAL SKILLS</span>
          <h2 className="section-title">Technical Expertise & Tooling</h2>
          <p className="section-subtitle">
            Categorized skills across full stack development, database architecture, AI tools, and developer platforms.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((cat, index) => (
            <div key={index} className="skill-cat-card glass-panel">
              <div className="cat-header">
                <div className="cat-icon-wrapper">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="cat-title">{cat.title}</h3>
                  <span className="cat-badge">{cat.category}</span>
                </div>
              </div>

              <div className="skill-items-list">
                {cat.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item-pill">
                    <div className="skill-item-top">
                      <div className="skill-name-wrapper">
                        <CheckCircle size={15} className="check-icon" />
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-tag">{skill.type}</span>
                    </div>
                    <span className="skill-detail-text">{skill.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
