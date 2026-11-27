import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Download, ChevronRight, GraduationCap, Briefcase, Code2, Award, Users, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo, featuredProjects } from '../data/portfolioData';

export default function SixtySecondModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    // Lock background page scroll while modal is active
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="sixty-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sixty-second-heading"
    >
      <div
        className="sixty-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button Inside Top-Right Corner */}
        <button
          onClick={onClose}
          className="sixty-modal-close-btn"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* 1. Top Header: Uppercase Label, Large Heading & Subtitle */}
        <div>
          <div className="sixty-eyebrow">
            <Sparkles size={14} />
            <span>THE 60-SECOND VERSION</span>
          </div>

          <h2 id="sixty-second-heading" className="sixty-heading">
            Hi, I'm Maghathishree.
          </h2>

          <p className="sixty-subtitle">
            Third-Year B.Tech Information Technology student at Thiagarajar College of Engineering, Madurai (CGPA: 8.78/10). Driven by understanding root causes and turning curiosity into reliable, scalable software.
          </p>
        </div>

        {/* 2. One Large Light-Grey Information Card */}
        <div className="sixty-info-card">
          <img
            src="/maghathishree.jpg"
            alt="Maghathishree M"
            className="sixty-photo"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', flex: 1, minWidth: 0 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.785rem', fontWeight: 700, color: '#0F766E', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                <GraduationCap size={14} />
                <span>Education & Track Record</span>
              </div>
              <div style={{ fontSize: '0.96875rem', fontWeight: 650, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                Thiagarajar College of Engineering, Madurai
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                B.Tech Information Technology · 2024–2028 • <strong>CGPA: 8.78/10</strong>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.785rem', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                <Briefcase size={14} />
                <span>Internship Experience</span>
              </div>
              <div style={{ fontSize: '0.90625rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '0.1rem' }}>
                Infosys Springboard 7.0 Intern — Food Inventory Project
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                Built full-stack surplus food rescue services with FastAPI, MongoDB, and geospatial matching logic.
              </div>
            </div>

            <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.785rem', fontWeight: 700, color: '#0369A1', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                <Code2 size={14} />
                <span>Technical Focus</span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.15rem', lineHeight: '1.45' }}>
                Java (OOP & Data Structures), React, Next.js, Express.js, Python, FastAPI, MongoDB, MySQL, Firebase Firestore, and Google Gemini API.
              </div>
            </div>
          </div>
        </div>

        {/* 3. Three Projects to Know Me By (Clickable Rows) */}
        <div>
          <div className="sixty-projects-title">
            Three Projects to Know Me By
          </div>

          <div className="sixty-projects-list">
            {featuredProjects.map((proj) => (
              <a
                key={proj.id}
                href={proj.liveDemo || proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="sixty-project-row"
              >
                <div>
                  <div className="sixty-project-name">
                    {proj.title}
                  </div>
                  <div className="sixty-project-desc">
                    {proj.tagline} • <span style={{ color: 'var(--text-muted)' }}>{proj.technologies.slice(0, 4).join(', ')}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--accent-teal)', fontSize: '0.84rem', fontWeight: 600, flexShrink: 0 }}>
                  <span>Explore</span>
                  <ChevronRight size={16} />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* 4. Academic Record & Campus Leadership */}
        <div>
          <div className="sixty-projects-title">
            Academic Record & Campus Leadership
          </div>

          <div className="sixty-leadership-grid">
            <div className="sixty-leadership-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#1D4ED8', fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.2rem' }}>
                <Users size={14} />
                <span>Placement Representative</span>
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Thiagarajar College of Engineering • Coordinating recruitment drives, placement opportunities, and student communications.
              </div>
            </div>

            <div className="sixty-leadership-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#EA580C', fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.2rem' }}>
                <Award size={14} />
                <span>TEDxTCE Master of Ceremonies</span>
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Hosted campus flagship event before 500+ attendees; managed live speaker transitions and audience pacing.
              </div>
            </div>

            <div className="sixty-leadership-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#047857', fontWeight: 700, fontSize: '0.84rem', marginBottom: '0.2rem' }}>
                <GraduationCap size={14} />
                <span>Vidya Mandir Schooling</span>
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                Class XII: <strong>96.1%</strong> • Class X: <strong>93.4%</strong> • Graduated with high academic distinction.
              </div>
            </div>
          </div>
        </div>

        {/* 5. Footer Strip: Social Links + Download Résumé Button */}
        <div className="sixty-footer-strip">
          <div className="sixty-social-links">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="sixty-social-item"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="sixty-social-item"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="sixty-social-item"
            >
              <span>{personalInfo.email}</span>
            </a>
          </div>

          <a
            href={personalInfo.resumePdf}
            download="Maghathishree_M_Resume.pdf"
            className="btn btn-primary btn-sm"
            style={{ gap: '0.45rem' }}
          >
            <Download size={14} />
            <span>Download Official Résumé</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
