import React from 'react';
import { GraduationCap, Briefcase, BookCheck } from 'lucide-react';
import { educationData, experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">Experience & Journey</span>
          <h2 className="section-title">
            Academic Track & Professional Internship
          </h2>
          <p className="section-description">
            A chronological timeline of my university coursework, academic track record, and virtual engineering internship at Infosys Springboard.
          </p>
        </div>

        <div className="alvin-journey-grid">
          {/* Column 1: Professional Experience & Academic Focus */}
          <div className="alvin-journey-col">
            {/* Experience */}
            <div style={{ marginBottom: '2.5rem' }}>
              <div className="alvin-journey-col-title">
                <Briefcase size={17} color="var(--accent-teal)" />
                <span>Professional Experience</span>
              </div>

              <div className="alvin-timeline-list">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="alvin-timeline-card">
                    <div className="alvin-timeline-top">
                      <div>
                        <h4 className="alvin-timeline-role">{exp.role}</h4>
                        <div className="alvin-timeline-org">{exp.organization}</div>
                      </div>
                      <span className="badge badge-teal">{exp.period}</span>
                    </div>
                    <div style={{ fontSize: '0.785rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                      {exp.location} • {exp.type}
                    </div>
                    <p className="alvin-timeline-desc">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Focus & Key Coursework */}
            <div>
              <div className="alvin-journey-col-title">
                <BookCheck size={17} color="var(--accent-teal)" />
                <span>Key Coursework & Engineering Labs</span>
              </div>

              <div className="alvin-timeline-card">
                <h4 className="alvin-timeline-role" style={{ marginBottom: '0.35rem' }}>
                  Core Curriculum Mastery
                </h4>
                <div className="alvin-timeline-org" style={{ marginBottom: '0.65rem' }}>
                  Thiagarajar College of Engineering
                </div>
                <p className="alvin-timeline-desc" style={{ marginBottom: '0.85rem' }}>
                  Coursework built upon rigorous software engineering foundations, algorithmic problem-solving, and system design:
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {['Data Structures & Algorithms', 'Object-Oriented Programming (Java)', 'Database Management Systems (MySQL/MongoDB)', 'Operating Systems', 'Web Development', 'Computer Networks'].map((course, cIdx) => (
                    <span key={cIdx} className="tech-tag" style={{ fontSize: '0.75rem', padding: '0.2rem 0.5rem' }}>
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Education */}
          <div className="alvin-journey-col">
            <div className="alvin-journey-col-title">
              <GraduationCap size={17} color="var(--accent-teal)" />
              <span>Education</span>
            </div>

            <div className="alvin-timeline-list">
              {educationData.map((edu, idx) => (
                <div key={idx} className="alvin-timeline-card">
                  <div className="alvin-timeline-top">
                    <div>
                      <h4 className="alvin-timeline-role">{edu.institution}</h4>
                      <div className="alvin-timeline-org">{edu.degree}</div>
                    </div>
                    <span className="alvin-cgpa-badge">{edu.score}</span>
                  </div>
                  <div style={{ fontSize: '0.785rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    {edu.period}
                  </div>
                  <p className="alvin-timeline-desc">
                    {edu.highlights}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
