import React from 'react';
import { X, ExternalLink, CheckCircle, Code2, Layers, Cpu } from 'lucide-react';
import { GithubIcon } from './Icons';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="project-modal-card glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={22} />
        </button>

        <div className="modal-header">
          <span className="modal-category">{project.category}</span>
          <h3 className="modal-title">{project.title}</h3>
          <p className="modal-subtitle">{project.description}</p>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4 className="modal-sec-title"><Layers size={18} /> Technologies Used</h4>
            <div className="modal-tech-pills">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="tech-pill">{tech}</span>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h4 className="modal-sec-title"><CheckCircle size={18} /> Key Architecture & Implementation Details</h4>
            <ul className="modal-features-list">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx}>
                  <CheckCircle size={16} className="feat-check" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section preview-box">
            <h4 className="modal-sec-title"><Code2 size={18} /> Interactive Workflow Highlights</h4>
            <div className="workflow-demo">
              {project.demoWorkflow.map((step, idx) => (
                <div key={idx} className="wf-step">
                  <span className="wf-num">0{idx + 1}</span>
                  <div className="wf-info">
                    <span className="wf-title">{step.title}</span>
                    <span className="wf-desc">{step.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button 
            className="outline-btn github-placeholder-btn"
            onClick={() => alert("GitHub Repository link is configured as a placeholder for this project. Full source code available upon request.")}
          >
            <GithubIcon size={18} />
            <span>GitHub Repository (Placeholder)</span>
          </button>
          
          <button className="gradient-btn" onClick={onClose}>
            <span>Done Viewing</span>
          </button>
        </div>
      </div>
    </div>
  );
}
