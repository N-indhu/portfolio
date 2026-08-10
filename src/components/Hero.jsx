import React from 'react';
import { ArrowRight, Mail, Code, Terminal, Sparkles, MapPin, Database, Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Background glowing spheres */}
      <div className="glow-bg glow-1"></div>
      <div className="glow-bg glow-2"></div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="status-badge">
            <span className="pulse-dot"></span>
            <span>Available for Full Stack & Python Roles</span>
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">INDHU N</span>
          </h1>
          <h2 className="hero-subtitle">
            Python Full Stack Developer
          </h2>

          <p className="hero-description">
            Aspiring Python Developer with expertise in <strong>HTML, CSS, Python, and MySQL</strong>. Proficient in building responsive, real-world web applications with clean code, scalable database architectures, and AI integrations.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="gradient-btn">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="outline-btn">
              <span>Contact Me</span>
              <Mail size={18} />
            </a>
          </div>

          <div className="hero-socials">
            <span className="socials-label">Connect with me:</span>
            <div className="social-links">
              <a
                href="https://github.com/N-indhu"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/n-indhu-1a4804373"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
              <div className="location-pill">
                <MapPin size={16} className="pin-icon" />
                <span>Chennai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual Card with floating tech pills */}
        <div className="hero-visual">
          <div className="visual-frame glass-panel floating-anim">
            <div className="window-header">
              <div className="window-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <span className="window-title">indhu_fullstack_dev.py</span>
            </div>

            <div className="image-wrapper">
              <img src="/hero_art.jpg" alt="Developer Workspace Illustration" className="hero-img" />
              <div className="image-overlay"></div>
            </div>

            {/* Floating Tech Badges */}
            <div className="floating-badge badge-1 glass-panel">
              <Code size={16} className="badge-icon python" />
              <span>Python & Django</span>
            </div>

            <div className="floating-badge badge-2 glass-panel">
              <Database size={16} className="badge-icon mysql" />
              <span>MySQL & PostgreSQL</span>
            </div>

            <div className="floating-badge badge-3 glass-panel">
              <Cpu size={16} className="badge-icon ai" />
              <span>Claude AI API</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
