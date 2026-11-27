import React, { useState } from 'react';
import { Activity, Cpu, ChevronRight, MessageSquare } from 'lucide-react';
import { featuredProjects, currentlyWorkingProject } from '../data/portfolioData';
import AgriAssistDemo from './demos/AgriAssistDemo';
import FinaFlowDemo from './demos/FinaFlowDemo';
import FoodRedistributionDemo from './demos/FoodRedistributionDemo';
import ProjectStoryModal from './ProjectStoryModal';

export default function SelectedWork() {
  const [activeStoryProject, setActiveStoryProject] = useState(null);

  const renderDemo = (demoType) => {
    switch (demoType) {
      case 'agri-assist':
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
    <section id="work" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">
            Problems I noticed. Solutions I wanted to build.
          </h2>
          <p className="section-description">
            Detailed project presentations with working interactive previews, verified engineering investigations, and production deployments.
          </p>
        </div>

        {/* Featured Projects (01 AgriAssist, 02 FinaFlow AI, 03 Food Redistribution) */}
        <div className="alvin-projects-list">
          {featuredProjects.map((project) => (
            <article key={project.id} className="alvin-project-card">
              {/* Left Column: Interactive Demonstration */}
              <div className="alvin-project-demo-col">
                {renderDemo(project.demoType)}
              </div>

              {/* Right Column: Project Meta & Narrative */}
              <div className="alvin-project-info-col">
                <div className="alvin-project-header">
                  <span className="alvin-project-category">
                    {project.category}
                  </span>
                  <span className="alvin-project-num">
                    {project.number}
                  </span>
                </div>

                <h3 className="alvin-project-title">
                  {project.title}
                </h3>

                <p className="alvin-project-tagline">
                  "{project.tagline}"
                </p>

                <p className="alvin-project-desc">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="alvin-tech-row">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions: Read the story + Live Demo + GitHub + Callout */}
                <div className="alvin-project-actions">
                  <div className="alvin-project-links">
                    <button
                      onClick={() => setActiveStoryProject(project)}
                      className="alvin-link-story"
                    >
                      <span>Read the story</span>
                      <ChevronRight size={14} />
                    </button>

                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="alvin-link-text"
                      >
                        Live project
                      </a>
                    )}

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="alvin-link-text"
                    >
                      GitHub source
                    </a>
                  </div>

                  {project.takeawayQuote && (
                    <div className="alvin-project-callout">
                      <MessageSquare size={16} className="alvin-callout-icon" />
                      <span className="alvin-callout-text">
                        {project.takeawayQuote}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Currently Working Project Showcase: RoadGuard AI */}
        {currentlyWorkingProject && (
          <div style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="section-eyebrow" style={{ fontSize: '0.75rem' }}>
                Active Engineering
              </span>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: '0.2rem 0' }}>
                Currently In Development
              </h3>
            </div>

            <div
              style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--border-radius-lg)',
                padding: '2rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem',
                alignItems: 'center'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '999px',
                      background: '#EFF6FF',
                      color: '#1D4ED8',
                      border: '1px solid #BFDBFE'
                    }}
                  >
                    <Activity size={12} className="animate-pulse" />
                    {currentlyWorkingProject.statusBadge}
                  </span>
                </div>

                <h4 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', margin: '0 0 0.4rem' }}>
                  {currentlyWorkingProject.title}
                </h4>

                <p style={{ fontSize: '0.92rem', color: 'var(--accent-teal-dark)', fontWeight: 500, margin: '0 0 0.85rem' }}>
                  "{currentlyWorkingProject.tagline}"
                </p>

                <p style={{ fontSize: '0.90625rem', color: 'var(--text-secondary)', lineHeight: '1.6', margin: '0 0 1.25rem' }}>
                  {currentlyWorkingProject.description}
                </p>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {currentlyWorkingProject.technologies.map((t, idx) => (
                    <span key={idx} className="tech-tag" style={{ fontSize: '0.75rem', padding: '0.2rem 0.55rem' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architectural Highlights Panel */}
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--border-radius-md)',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.6rem' }}>
                  <Cpu size={16} color="var(--accent-teal)" />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Pipeline Architecture & Capabilities
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {currentlyWorkingProject.focusPoints.map((point, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                      <div
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: '#E0F2FE',
                          color: '#0284C7',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          flexShrink: 0,
                          marginTop: '2px'
                        }}
                      >
                        {idx + 1}
                      </div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.45' }}>
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Project Story Modal */}
      {activeStoryProject && (
        <ProjectStoryModal
          project={activeStoryProject}
          onClose={() => setActiveStoryProject(null)}
        />
      )}
    </section>
  );
}
