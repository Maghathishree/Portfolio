import React, { useEffect } from 'react';
import { X, Printer, Download, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="resume-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '820px' }}
      >
        {/* Top Control Bar */}
        <div
          style={{
            padding: '1rem 1.75rem',
            background: 'var(--bg-tertiary)',
            borderBottom: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
              Curriculum Vitae — Maghathishree M
            </span>
            <span className="badge badge-teal" style={{ fontSize: '0.72rem' }}>Verified 2026</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a
              href="/Maghathishree_M_Resume.pdf"
              download="Maghathishree_M_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              aria-label="Download Original Resume PDF"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
            <button onClick={handlePrint} className="btn btn-secondary btn-sm" aria-label="Print / Save PDF">
              <Printer size={14} />
              <span>Print View</span>
            </button>
            <button onClick={onClose} className="modal-close-btn" aria-label="Close CV Modal">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div className="resume-paper" id="resume-document">
          {/* Header */}
          <div className="resume-header">
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <img
                src="/maghathishree.jpg"
                alt="Maghathishree M"
                style={{
                  width: '84px',
                  height: '96px',
                  objectFit: 'cover',
                  objectPosition: '50% 15%',
                  borderRadius: '4px',
                  border: '1px solid #CBD5E1'
                }}
              />
              <div className="resume-name-block">
                <h2>{personalInfo.name}</h2>
                <p>Third-Year B.Tech IT Student · Thiagarajar College of Engineering</p>
                <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Cuddalore, Tamil Nadu, India
                </div>
              </div>
            </div>

            <div className="resume-contact-block">
              <div>{personalInfo.email}</div>
              <div>{personalInfo.phone}</div>
              <div>github.com/Maghathishree</div>
              <div>linkedin.com/in/maghathishree-m-b85b89371</div>
            </div>
          </div>

          {/* Education */}
          <div className="resume-section">
            <h3 className="resume-sec-title">Education</h3>
            
            <div style={{ marginBottom: '0.75rem' }}>
              <div className="resume-row">
                <strong>Thiagarajar College of Engineering, Madurai</strong>
                <span style={{ fontFamily: 'var(--font-mono)' }}>2024 – 2028</span>
              </div>
              <div className="resume-row" style={{ color: 'var(--text-secondary)' }}>
                <span>Bachelor of Technology – Information Technology</span>
                <strong>CGPA: 8.78 / 10</strong>
              </div>
            </div>

            <div style={{ marginBottom: '0.5rem' }}>
              <div className="resume-row">
                <strong>Vidya Mandir Matric Higher Secondary School, Alathiyur</strong>
                <span style={{ fontFamily: 'var(--font-mono)' }}>2023 – 2024</span>
              </div>
              <div className="resume-row" style={{ color: 'var(--text-secondary)' }}>
                <span>Higher Secondary Certificate (Class XII)</span>
                <strong>Percentage: 96.1%</strong>
              </div>
            </div>

            <div>
              <div className="resume-row">
                <strong>Vidya Mandir Matric Higher Secondary School, Alathiyur</strong>
                <span style={{ fontFamily: 'var(--font-mono)' }}>2021 – 2022</span>
              </div>
              <div className="resume-row" style={{ color: 'var(--text-secondary)' }}>
                <span>Secondary School Leaving Certificate (Class X)</span>
                <strong>Percentage: 93.4%</strong>
              </div>
            </div>
          </div>

          {/* Area of Interest */}
          <div className="resume-section">
            <h3 className="resume-sec-title">Area of Interest</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
              Object-Oriented Programming, Database Management Systems, Web Development
            </p>
          </div>

          {/* Technical Skills */}
          <div className="resume-section">
            <h3 className="resume-sec-title">Technical Skills</h3>
            <ul style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <li><strong>Programming Language:</strong> Java</li>
              <li><strong>Databases:</strong> MySQL, MongoDB (used in internship)</li>
              <li><strong>Web Development:</strong> HTML, CSS, Express.js, React, Next.js</li>
              <li><strong>Developer Tools & Platforms:</strong> Git, GitHub, VS Code, Firebase</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="resume-section">
            <h3 className="resume-sec-title">Projects</h3>

            <div style={{ marginBottom: '1rem' }}>
              <div className="resume-row">
                <strong>AgriAssist <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>– Next.js, Express.js, Genkit, Firebase</span></strong>
                <span style={{ fontFamily: 'var(--font-mono)' }}>Sep 2025 – Oct 2025</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--accent-teal-dark)', fontWeight: 600, marginBottom: '0.35rem' }}>
                Hackathon Project (Team Size: 6)
              </div>
              <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', listStyle: 'disc' }}>
                <li>Developed an AI-powered agricultural advisory platform using soil, rainfall, and regional conditions to generate crop recommendations.</li>
                <li>Integrated plant-image analysis, soil guidance, and multilingual TTS for accessible farmer recommendations.</li>
              </ul>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <div className="resume-row">
                <strong>FinaFlow AI <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>– React, Next.js, Firebase, Genkit, Google Gemini API</span></strong>
                <span style={{ fontFamily: 'var(--font-mono)' }}>Apr 2026 – May 2026</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--accent-teal-dark)', fontWeight: 600, marginBottom: '0.35rem' }}>
                Academic Project (Team Size: 3)
              </div>
              <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', listStyle: 'disc' }}>
                <li>Built a behavior-aware expense tracker that analyzes spending patterns, predicts upcoming expenses, and provides subscription reminders.</li>
                <li>Designed a Weekly Spending Replay dashboard to visualize categorized expenses and spending trends.</li>
              </ul>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="resume-section">
            <h3 className="resume-sec-title">Professional Experience</h3>
            <div className="resume-row">
              <strong>Infosys Springboard <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>– React, FastAPI, Python, MongoDB, JWT Authentication</span></strong>
              <span style={{ fontFamily: 'var(--font-mono)' }}>Jun 2026 – Aug 2026</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--accent-teal-dark)', fontWeight: 600, marginBottom: '0.35rem' }}>
              Intern – Food Inventory (Remote)
            </div>
            <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', listStyle: 'disc' }}>
              <li>Developed an AI-powered food redistribution platform analyzing inventory, expiry, and demand data to identify potential food surplus early.</li>
              <li>Implemented intelligent surplus matching between businesses, NGOs and community kitchens to streamline food redistribution.</li>
            </ul>
          </div>

          {/* Certifications */}
          <div className="resume-section">
            <h3 className="resume-sec-title">Certifications</h3>
            <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', listStyle: 'disc' }}>
              <li><strong>IBM Generative AI: Prompt Engineering Basics</strong> – Coursera (Nov 2025)</li>
              <li><strong>Google AI Essentials</strong> – Coursera (Jun 2025)</li>
            </ul>
          </div>

          {/* Leadership & Activities */}
          <div className="resume-section" style={{ marginBottom: 0 }}>
            <h3 className="resume-sec-title">Leadership & Activities</h3>
            <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', paddingLeft: '1.25rem', listStyle: 'disc' }}>
              <li><strong>Placement Representative:</strong> Coordinated placement activities and opportunities.</li>
              <li><strong>TEDxTCE – Master of Ceremonies (MOC):</strong> Hosted the event and managed stage proceedings.</li>
              <li><strong>GirlScript Summer of Code (GSSoC) Contributor:</strong> Fixed bugs and added features through GitHub pull requests.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Tip: Press Ctrl+P or the print button to generate a clean PDF.
          </span>
          <button onClick={onClose} className="btn btn-secondary btn-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
