import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, Compass, Code2, CheckCircle2, ShieldAlert } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectStoryModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const challenge = project.challengeDetails || {};

  return createPortal(
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: 'min(820px, 94vw)', maxHeight: '88vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
              <span className="badge badge-teal" style={{ fontSize: '0.72rem' }}>
                {project.category}
              </span>
              <span style={{ fontSize: '0.785rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                PROJECT {project.number}
              </span>
            </div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: 0 }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--accent-teal-dark)', margin: '0.15rem 0 0', fontWeight: 500 }}>
              "{project.tagline}"
            </p>
          </div>

          <button onClick={onClose} className="modal-close-btn" aria-label="Close story modal">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Story Body */}
        <div className="modal-body" style={{ gap: '1.4rem' }}>
          {/* Project Summary */}
          <div>
            <h4 className="modal-section-title">
              <Compass size={16} color="var(--accent-teal)" />
              <span>Project Overview & Problem Statement</span>
            </h4>
            <div style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
              <p style={{ fontSize: '0.90625rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                {project.description}
              </p>
            </div>
          </div>

          {/* Key Capabilities / Features */}
          {project.features && project.features.length > 0 && (
            <div>
              <h4 className="modal-section-title">
                <CheckCircle2 size={16} color="#059669" />
                <span>Implemented Key Features</span>
              </h4>
              <ul style={{ margin: 0, paddingLeft: '1.25rem', listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {project.features.map((feat, idx) => (
                  <li key={idx} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Engineering Challenge & Deep-Dive Investigation */}
          {challenge.challengeTitle && (
            <div>
              <h4 className="modal-section-title">
                <ShieldAlert size={16} color="#DC2626" />
                <span>Engineering Challenge & Technical Deep-Dive</span>
              </h4>

              <div style={{
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                borderRadius: '8px',
                padding: '1.1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.9rem'
              }}>
                <div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#991B1B', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Challenge Addressed
                  </span>
                  <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#7F1D1D', margin: '0.2rem 0 0' }}>
                    {challenge.challengeTitle}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '0.75rem 0.9rem', borderRadius: '6px', border: '1px solid #FCA5A5' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#991B1B', display: 'block', marginBottom: '0.2rem' }}>
                      What Happened
                    </span>
                    <p style={{ fontSize: '0.85rem', color: '#374151', margin: 0, lineHeight: '1.5' }}>
                      {challenge.whatHappened}
                    </p>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '0.75rem 0.9rem', borderRadius: '6px', border: '1px solid #FCA5A5' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#991B1B', display: 'block', marginBottom: '0.2rem' }}>
                      Root Cause
                    </span>
                    <p style={{ fontSize: '0.85rem', color: '#374151', margin: 0, lineHeight: '1.5' }}>
                      {challenge.rootCause}
                    </p>
                  </div>
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '0.75rem 0.9rem', borderRadius: '6px', border: '1px solid #FCA5A5' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#991B1B', display: 'block', marginBottom: '0.2rem' }}>
                    How I Investigated It
                  </span>
                  <p style={{ fontSize: '0.85rem', color: '#374151', margin: 0, lineHeight: '1.5' }}>
                    {challenge.howInvestigated}
                  </p>
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.85)', padding: '0.75rem 0.9rem', borderRadius: '6px', border: '1px solid #FCA5A5' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#047857', display: 'block', marginBottom: '0.2rem' }}>
                    How I Would Improve It / Resolution Path
                  </span>
                  <p style={{ fontSize: '0.85rem', color: '#064E3B', margin: 0, lineHeight: '1.5' }}>
                    {challenge.howImproved}
                  </p>
                </div>

                {challenge.whatILearned && (
                  <div style={{ background: '#F0FDF4', padding: '0.75rem 0.9rem', borderRadius: '6px', border: '1px solid #86EFAC' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#166534', display: 'block', marginBottom: '0.2rem' }}>
                      Key Takeaway & Engineering Lesson
                    </span>
                    <p style={{ fontSize: '0.85rem', color: '#14532D', margin: 0, lineHeight: '1.5', fontStyle: 'italic' }}>
                      "{challenge.whatILearned}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className="modal-section-title">
              <Code2 size={16} color="var(--accent-teal)" />
              <span>Technologies & Architecture</span>
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {project.technologies.map((t, idx) => (
                <span key={idx} className="tech-tag" style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                style={{ gap: '0.4rem' }}
              >
                <ExternalLink size={13} />
                <span>Open Live Demo</span>
              </a>
            )}

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ gap: '0.4rem' }}
            >
              <GithubIcon size={14} />
              <span>GitHub Repository</span>
            </a>
          </div>

          <button onClick={onClose} className="btn btn-secondary btn-sm">
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
