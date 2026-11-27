import React from 'react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo, technologiesData } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="alvin-about-grid">
          {/* Left Column: The Person Behind The Projects */}
          <div className="alvin-about-narrative">
            <span className="section-eyebrow">The Person Behind The Projects</span>
            <h2 className="alvin-about-title" style={{ whiteSpace: 'pre-line' }}>
              {personalInfo.aboutHeading}
            </h2>

            <div className="alvin-about-paragraphs">
              {personalInfo.aboutText.map((p, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>

            {/* Links */}
            <div className="alvin-about-links">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.45rem' }}
              >
                <GithubIcon size={15} />
                <span>GitHub Profile</span>
                <ArrowUpRight size={13} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.45rem' }}
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn Profile</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Column: What I Work With */}
          <div className="alvin-tech-stack-column">
            <span className="section-eyebrow">What I Work With</span>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', margin: '0.2rem 0 1.25rem', fontWeight: 650 }}>
              Technologies & Core Tooling
            </h3>

            <div className="alvin-tech-rows">
              {technologiesData.map((row, idx) => (
                <div key={idx} className="alvin-tech-category-row">
                  <div className="alvin-tech-category-name">
                    {row.category}
                  </div>
                  <div className="alvin-tech-category-pills">
                    {row.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="alvin-tech-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '1.5rem', padding: '0.85rem 1rem', background: 'var(--bg-tertiary)', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Verified through coursework, hackathons, and virtual internship deliverables. No artificial percentage bars.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
