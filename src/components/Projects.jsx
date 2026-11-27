import React, { useState } from 'react';
import { ArrowRight, Sparkles, Sprout, Wallet, UtensilsCrossed, Play, BookOpen } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import ProjectCaseStudyModal from './ProjectCaseStudyModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const getBannerClass = (id) => {
    switch (id) {
      case 'agriassist':
        return 'project-banner-agri';
      case 'finaflow-ai':
        return 'project-banner-fina';
      case 'food-redistribution':
        return 'project-banner-food';
      default:
        return '';
    }
  };

  const getProjectIcon = (id) => {
    switch (id) {
      case 'agriassist':
        return <Sprout size={20} color="#6EE7B7" />;
      case 'finaflow-ai':
        return <Wallet size={20} color="#C4B5FD" />;
      case 'food-redistribution':
        return <UtensilsCrossed size={20} color="#7DD3FC" />;
      default:
        return <Sparkles size={20} />;
    }
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">Featured Projects & Case Studies</h2>
          <p className="section-description">
            Detailed engineering case studies structured around real-world problem statements, architectural tradeoffs, hands-on interactive demonstrations, and measurable outcomes.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.id} className="project-card">
              <div className={`project-banner ${getBannerClass(project.id)}`}>
                <div className="project-banner-meta">
                  <span className="project-type-chip">{project.type}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {getProjectIcon(project.id)}
                  </div>
                </div>
                <div className="project-banner-title">
                  <h3>{project.title}</h3>
                  <p>{project.duration}</p>
                </div>
              </div>

              <div className="project-body">
                <div style={{ marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Core Challenge
                  </span>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: '1.5' }}>
                    {project.problemStatement.slice(0, 140)}...
                  </p>
                </div>

                <div className="project-tech-stack">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <span className="project-role-text">
                    {project.teamSize ? `Team of ${project.teamSize}` : 'Internship Project'}
                  </span>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn btn-secondary btn-sm"
                    style={{ gap: '0.4rem', padding: '0.45rem 0.85rem' }}
                    aria-label={`Open case study for ${project.title}`}
                  >
                    <BookOpen size={14} color="var(--accent-teal)" />
                    <span>Case Study & Demo</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
