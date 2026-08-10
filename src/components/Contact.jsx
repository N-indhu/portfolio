import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate sending message to backend API / Email Service
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">07. GET IN TOUCH</span>
          <h2 className="section-title">Let's Connect & Collaborate</h2>
          <p className="section-subtitle">
            Open for Python Full Stack Developer roles, internships, and technical discussions. Feel free to send a message!
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Card */}
          <div className="contact-info-card glass-panel">
            <h3 className="info-title">Contact Information</h3>
            <p className="info-subtitle">
              Reach out directly via email, phone, or connect on LinkedIn and GitHub.
            </p>

            <div className="contact-methods">
              <a href="mailto:indhunimmanapalli@gmail.com" className="method-item">
                <div className="method-icon-box blue">
                  <Mail size={22} />
                </div>
                <div>
                  <span className="method-label">Email Address</span>
                  <span className="method-value">indhunimmanapalli@gmail.com</span>
                </div>
              </a>

              <a href="tel:9391875435" className="method-item">
                <div className="method-icon-box purple">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="method-label">Phone Number</span>
                  <span className="method-value">+91 9391875435</span>
                </div>
              </a>

              <div className="method-item">
                <div className="method-icon-box cyan">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="method-label">Location</span>
                  <span className="method-value">Chennai, Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            <div className="info-socials">
              <span className="socials-heading">Professional Profiles:</span>
              <div className="social-buttons-row">
                <a
                  href="https://www.linkedin.com/in/n-indhu-1a4804373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn linkedin"
                >
                  <LinkedinIcon size={20} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/N-indhu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn github"
                >
                  <GithubIcon size={20} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="contact-form-card glass-panel">
            <h3 className="form-title">Send a Message</h3>
            
            {submitted ? (
              <div className="form-success-banner">
                <CheckCircle2 size={48} className="success-icon" />
                <h4>Thank You! Your message has been sent.</h4>
                <p>
                  I have received your message and will get back to you shortly at your provided email address.
                </p>
                <button 
                  className="outline-btn btn-sm"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Recruiter Name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Your Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="e.g. recruiter@company.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="e.g. Python Full Stack Developer Role Opportunity"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="form-note">
                  <Sparkles size={14} className="sparkle-icon" />
                  <span>Form structured for easy connection with EmailJS / Flask API endpoints.</span>
                </div>

                <button type="submit" className="gradient-btn send-btn" disabled={loading}>
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
