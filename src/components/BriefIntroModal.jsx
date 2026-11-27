import React, { useEffect } from 'react';
import { X, User, MapPin, GraduationCap, Award, Code2, Sparkles, Download, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function BriefIntroModal({ onClose }) {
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

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: 'min(640px, 94vw)', maxHeight: '88vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                background: 'var(--accent-teal-subtle)',
                color: 'var(--accent-teal-dark)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <User size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: 0 }}>
                Brief Introduction
              </h3>
              <span style={{ fontSize: '0.785rem', color: 'var(--text-muted)' }}>
                Personal & Academic Snapshot
              </span>
            </div>
          </div>

          <button onClick={onClose} className="modal-close-btn" aria-label="Close intro modal">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body" style={{ gap: '1.25rem' }}>
          {/* Profile Overview Card */}
          <div
            style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'center',
              background: 'var(--bg-primary)',
              padding: '1rem',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
            }}
          >
            <img
              src="/maghathishree.jpg"
              alt="Maghathishree M"
              style={{
                width: '68px',
                height: '76px',
                objectFit: 'cover',
                borderRadius: '6px',
                border: '1px solid var(--border-light)',
                flexShrink: 0,
              }}
            />
            <div>
              <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                {personalInfo.name}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--accent-teal)', fontWeight: 600, margin: 0 }}>
                Third-Year B.Tech Information Technology Student
              </p>
              <div style={{ fontSize: '0.785rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Thiagarajar College of Engineering, Madurai (2024–2028) • <strong>CGPA: 8.78/10</strong>
              </div>
            </div>
          </div>

          {/* Professional Narrative */}
          <div>
            <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              About My Journey
            </h5>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.65', margin: 0 }}>
              I am an enthusiastic Information Technology student passionate about building dependable, scalable software solutions. My core competencies center on <strong>Object-Oriented Programming in Java</strong>, <strong>Relational & Document Databases (MySQL, MongoDB)</strong>, and <strong>Full-Stack Web Engineering (React, Next.js, Express.js)</strong>.
            </p>
          </div>

          {/* Key Pillars */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
            <div style={{ background: 'var(--bg-primary)', padding: '0.85rem', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent-navy)', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.2rem' }}>
                <GraduationCap size={15} color="var(--accent-teal)" />
                <span>Academic Record</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.45' }}>
                TCE Madurai (CGPA 8.78/10) • Vidya Mandir Class XII: 96.1% • Class X: 93.4%
              </p>
            </div>

            <div style={{ background: 'var(--bg-primary)', padding: '0.85rem', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent-navy)', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.2rem' }}>
                <Sparkles size={15} color="#4338CA" />
                <span>Practical Experience</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.45' }}>
                Infosys Springboard Intern, AgriAssist Hackathon Team Lead, GSSoC Open Source Contributor.
              </p>
            </div>
          </div>

          {/* Location & Quick Contact */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <MapPin size={14} color="var(--accent-teal)" />
              <span>Cuddalore & Madurai, Tamil Nadu, India</span>
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              style={{ fontSize: '0.8rem', color: 'var(--accent-teal)', fontWeight: 600 }}
            >
              {personalInfo.email}
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <a
            href="/Maghathishree_M_Resume.pdf"
            download="Maghathishree_M_Resume.pdf"
            className="btn btn-secondary btn-sm"
            style={{ gap: '0.35rem' }}
          >
            <Download size={13} />
            <span>Download Full Resume</span>
          </a>
          <button onClick={onClose} className="btn btn-primary btn-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
