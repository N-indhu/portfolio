import React from 'react';
import { ArrowUp, Mail, Heart, Code2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <Code2 size={22} className="logo-icon-sm" />
              <span>INDHU <span className="gradient-text">N</span></span>
            </a>
            <p className="brand-tagline">
              Python Full Stack Developer building responsive, real-world web applications with clean code and modern database architecture.
            </p>
          </div>

          <div className="footer-nav">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-social-column">
            <h4 className="footer-heading">Connect</h4>
            <div className="footer-social-icons">
              <a
                href="https://github.com/N-indhu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="f-icon"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/n-indhu-1a4804373"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="f-icon"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="mailto:indhunimmanapalli@gmail.com"
                aria-label="Email"
                className="f-icon"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            © 2026 Indhu N. All Rights Reserved.
          </p>

          <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top">
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
