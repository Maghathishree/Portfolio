import React, { useEffect } from 'react';
import { X, ExternalLink, GitBranch, Layers, CheckCircle2, AlertCircle, Cpu, ShieldCheck } from 'lucide-react';
import { GithubIcon } from './Icons';
import AgriAssistDemo from './demos/AgriAssistDemo';
import FinaFlowDemo from './demos/FinaFlowDemo';
import FoodRedistributionDemo from './demos/FoodRedistributionDemo';

export default function ProjectCaseStudyModal({ project, onClose }) {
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

  const renderInteractiveDemo = () => {
    switch (project.demoType) {
      case 'agriassist':
        return <AgriAssistDemo />;
      case 'finaflow':
        return <FinaFlowDemo />;
      case 'food':
        return <FoodRedistributionDemo />;
      default:
        return null;
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: 'min(840px, 94vw)', maxHeight: '92vh' }}
      >
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-text">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-teal" style={{ fontSize: '0.75rem' }}>
                {project.type}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {project.duration}
              </span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close case study"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body" style={{ gap: '2rem' }}>
          {/* Quick Meta Row */}
          <div className="modal-meta-grid">
            <div className="modal-meta-item">
              <span className="modal-meta-label">My Role</span>
              <span className="modal-meta-value">{project.role}</span>
            </div>
            <div className="modal-meta-item">
              <span className="modal-meta-label">Team Structure</span>
              <span className="modal-meta-value">{project.teamSize ? `${project.teamSize} Members` : 'Individual Project'}</span>
            </div>
            <div className="modal-meta-item">
              <span className="modal-meta-label">Primary Stack</span>
              <span className="modal-meta-value">{project.technologies.slice(0, 3).join(', ')}</span>
            </div>
          </div>

          {/* 1. Problem Statement & Objective */}
          <div>
            <h4 className="modal-section-title">
              <AlertCircle size={18} color="#D97706" />
              <span>1. Problem Statement & Objective</span>
            </h4>
            <div style={{ background: 'var(--bg-primary)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-subtle)', marginBottom: '0.75rem' }}>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                <strong>The Challenge:</strong> {project.problemStatement}
              </p>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              <strong>Project Goal:</strong> {project.projectObjective}
            </p>
          </div>

          {/* 2. My Contribution */}
          <div>
            <h4 className="modal-section-title">
              <GitBranch size={18} color="var(--accent-teal)" />
              <span>2. My Engineering Contribution</span>
            </h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.65' }}>
              {project.myContribution}
            </p>
          </div>

          {/* 3. Interactive Sandbox / Live Demonstration */}
          <div>
            <h4 className="modal-section-title">
              <Cpu size={18} color="#6366F1" />
              <span>3. Interactive Project Demonstration</span>
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Test the core algorithms and data flow directly within this simulated sandbox:
            </p>
            {renderInteractiveDemo()}
          </div>

          {/* 4. Architecture & Workflow Diagram */}
          <div>
            <h4 className="modal-section-title">
              <Layers size={18} color="var(--accent-navy)" />
              <span>4. Architecture & Workflow Flow</span>
            </h4>
            <div className="modal-architecture-box">
              {project.architecture}
            </div>
          </div>

          {/* 5. Technology Choices & Architectural Reasoning */}
          <div>
            <h4 className="modal-section-title">
              <ShieldCheck size={18} color="var(--accent-teal)" />
              <span>5. Technology Choices & Technical Reasoning</span>
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.85rem' }}>
              {project.technologyReasoning.map((item, i) => (
                <div key={i} style={{ background: 'var(--bg-primary)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--accent-navy)', marginBottom: '0.25rem' }}>
                    {item.tech}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.45' }}>
                    {item.reason}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Key Features & Deliverables */}
          <div>
            <h4 className="modal-section-title">
              <CheckCircle2 size={18} color="var(--accent-teal)" />
              <span>6. Important Features</span>
            </h4>
            <div className="modal-key-points">
              {project.keyFeatures.map((feat, idx) => (
                <div key={idx} className="modal-point-item">
                  <div className="point-dot" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 7. Outcome & Verified Impact */}
          <div style={{ padding: '1.25rem', background: '#F8FAFC', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              Project Outcome & Validation
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.55' }}>
              {project.impact}
            </p>
          </div>
        </div>

        {/* Footer Actions with Verified Links */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ gap: '0.4rem' }}
            >
              <GithubIcon size={15} />
              <span>View GitHub</span>
            </a>
          </div>

          <button onClick={onClose} className="btn btn-primary btn-sm">
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
