import React, { useEffect } from 'react';
import { X, CheckCircle2, Cpu, Users, Calendar, Layers, ShieldCheck } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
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

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-text">
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close project modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {/* Metadata Grid */}
          <div className="modal-meta-grid">
            <div className="modal-meta-item">
              <span className="modal-meta-label">Project Type</span>
              <span className="modal-meta-value">{project.type}</span>
            </div>
            <div className="modal-meta-item">
              <span className="modal-meta-label">Timeline</span>
              <span className="modal-meta-value">{project.duration}</span>
            </div>
            <div className="modal-meta-item">
              <span className="modal-meta-label">Team & Role</span>
              <span className="modal-meta-value">
                {project.teamSize ? `Team of ${project.teamSize}` : 'Solo / Direct'} · {project.role}
              </span>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h4 className="modal-section-title">Overview & Purpose</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: '1.65' }}>
              {project.summary}
            </p>
          </div>

          {/* Key Deliverables & Implementation */}
          <div>
            <h4 className="modal-section-title">Key Engineering Highlights</h4>
            <div className="modal-key-points">
              {project.keyPoints.map((pt, idx) => (
                <div key={idx} className="modal-point-item">
                  <div className="point-dot" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Pipeline */}
          <div>
            <h4 className="modal-section-title">System & Data Pipeline</h4>
            <div className="modal-architecture-box">
              {project.architecture}
            </div>
          </div>

          {/* Technologies Used */}
          <div>
            <h4 className="modal-section-title">Technologies Utilized</h4>
            <div className="project-tech-stack" style={{ margin: 0 }}>
              {project.technologies.map((tech, i) => (
                <span key={i} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button onClick={onClose} className="btn btn-secondary btn-sm">
            Close Overview
          </button>
        </div>
      </div>
    </div>
  );
}
