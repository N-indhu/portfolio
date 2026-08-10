import React, { useState } from 'react';
import { BookOpen, Bot, FileCheck, ExternalLink, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';
import ProjectModal from './ProjectModal';
import './Projects.css';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectList = [
    {
      id: 1,
      title: "Online Book Store Web Application",
      category: "Full Stack Web App",
      icon: <BookOpen size={28} className="project-card-icon blue" />,
      description: "Developed a full-stack web application using Python (Flask/Django), HTML, CSS, JavaScript, and MySQL. Implemented user authentication and CRUD operations for managing books and orders.",
      technologies: ["Python", "Flask / Django", "HTML5", "CSS3", "JavaScript", "MySQL", "Git"],
      keyFeatures: [
        "User authentication (signup/login) and secure session management",
        "Full CRUD operations for catalog management and customer orders",
        "Integrated Python backend business logic with responsive HTML templates",
        "Client-side & server-side form validation for clean data entry",
        "Responsive glassmorphism UI designed with modern CSS",
        "Git & GitHub version control for structured code deployment"
      ],
      demoWorkflow: [
        { title: "User Authentication", desc: "Secure user registration & login handling via Flask/Django session auth." },
        { title: "Book Catalog & Order CRUD", desc: "Real-time SQL database operations for searching, adding, and ordering books." },
        { title: "Cart & Validation", desc: "Interactive JavaScript validation ensuring valid checkout and item quantities." }
      ]
    },
    {
      id: 2,
      title: "AI-Powered Chatbot using Claude.ai API",
      category: "AI & Web Application",
      icon: <Bot size={28} className="project-card-icon purple" />,
      description: "Built an intelligent chatbot interface integrating Claude.ai API using Python and HTML/CSS/JavaScript. Applied prompt engineering techniques to create effective AI prompts.",
      technologies: ["Python", "Claude.ai API", "HTML5", "CSS3", "JavaScript", "Prompt Engineering"],
      keyFeatures: [
        "Seamless REST API integration connecting Claude.ai backend with web UI",
        "Advanced prompt engineering for structured, context-aware AI outputs",
        "Dynamic real-time chat interface with active typing indicators",
        "Client-side conversation history tracking and context retention",
        "Adherence to responsible AI guidelines and safety guardrails"
      ],
      demoWorkflow: [
        { title: "Prompt Engine", desc: "Custom engineered system prompts directing Claude API to format outputs cleanly." },
        { title: "Streaming REST Handler", desc: "Async Python backend relaying user queries to Claude.ai API endpoints." },
        { title: "Interactive UI", desc: "Sleek dark chat interface with real-time response rendering." }
      ]
    },
    {
      id: 3,
      title: "AI-Assisted Resume Screener",
      category: "Generative AI & Data Tool",
      icon: <FileCheck size={28} className="project-card-icon cyan" />,
      description: "Developed a resume screening tool using Python and generative AI frameworks. Matched candidates to job descriptions and designed prompts to extract key skills and qualifications.",
      technologies: ["Python", "Generative AI Frameworks", "MySQL", "HTML5", "CSS3", "JavaScript"],
      keyFeatures: [
        "Automated candidate resume parsing and job description matching",
        "Generative AI prompt design to extract core technical skills and CGPA",
        "Relational MySQL database schema to store candidate profiles and scores",
        "Interactive HR dashboard UI for filtering, sorting, and reviewing candidates",
        "Data-driven match scoring system to streamline recruitment workflows"
      ],
      demoWorkflow: [
        { title: "Resume Parsing", desc: "Extracting candidate experience, skills, and education metrics using AI prompts." },
        { title: "MySQL Storage", desc: "Saving parsed candidate metadata into relational MySQL tables." },
        { title: "HR Dashboard", desc: "Interactive frontend table visualizing candidate fit scores and skill tags." }
      ]
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">04. PORTFOLIO PROJECTS</span>
          <h2 className="section-title">Featured Full Stack & AI Projects</h2>
          <p className="section-subtitle">
            Real-world applications showcasing Python development, database management, clean frontend interfaces, and AI API integrations.
          </p>
        </div>

        <div className="projects-grid">
          {projectList.map((project) => (
            <div key={project.id} className="project-card glass-panel">
              <div className="card-top">
                <div className="card-header-row">
                  <div className="icon-badge-box">
                    {project.icon}
                  </div>
                  <span className="project-cat-pill">{project.category}</span>
                </div>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
              </div>

              <div className="card-middle">
                <h4 className="tech-heading">Technologies:</h4>
                <div className="tech-tags">
                  {project.technologies.slice(0, 5).map((tech, idx) => (
                    <span key={idx} className="project-tech-tag">{tech}</span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="project-tech-tag more">+{project.technologies.length - 5}</span>
                  )}
                </div>

                <div className="features-preview">
                  <h4 className="feat-heading">Key Features:</h4>
                  <ul className="mini-feat-list">
                    {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} className="mini-check" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="card-bottom">
                <button 
                  className="outline-btn btn-sm github-btn"
                  onClick={() => alert(`GitHub Repository link for "${project.title}" is configured as a placeholder. Source code available upon recruiter request.`)}
                >
                  <GithubIcon size={16} />
                  <span>GitHub Repository</span>
                </button>

                <button 
                  className="gradient-btn btn-sm view-proj-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  <span>View Project</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
}
