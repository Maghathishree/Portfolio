import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Foundation</span>
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-description">
            Strong academic track record complemented by verified industry certifications in Artificial Intelligence.
          </p>
        </div>

        <div className="edu-cert-grid">
          {/* Education Column */}
          <div className="education-column">
            <h3 className="column-title">
              <GraduationCap size={22} color="var(--accent-teal)" />
              <span>Academic Degrees</span>
            </h3>

            {educationData.map((item, index) => (
              <div key={index} className="edu-card">
                <div className="edu-card-top">
                  <div>
                    <h4 className="edu-inst">{item.institution}</h4>
                    <p className="edu-deg">{item.degree}</p>
                  </div>
                  <span className="edu-badge-score">{item.score}</span>
                </div>

                <div className="edu-meta-line">
                  <span>{item.period}</span>
                  <span>•</span>
                  <span>{item.location}</span>
                  <span>•</span>
                  <span>{item.status}</span>
                </div>

                {item.highlights && (
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem' }}>
                    {item.highlights.map((h, hIdx) => (
                      <li key={hIdx} style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                        <span style={{ color: 'var(--accent-teal)', marginTop: '0.2rem' }}>▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="cert-column">
            <h3 className="column-title">
              <Award size={22} color="var(--accent-teal)" />
              <span>Industry Certifications</span>
            </h3>

            {certificationsData.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-header">
                  <div>
                    <h4 className="cert-title">{cert.title}</h4>
                  </div>
                  <span className="cert-issuer-badge">{cert.badge}</span>
                </div>

                <div className="cert-meta">
                  <span>{cert.issuer}</span>
                  <span>•</span>
                  <span>{cert.issueDate}</span>
                </div>

                <div className="cert-tags">
                  {cert.skills.map((s, sIdx) => (
                    <span key={sIdx} className="cert-skill-pill">{s}</span>
                  ))}
                </div>
              </div>
            ))}

            <div style={{
              marginTop: 'auto',
              padding: '1.25rem',
              backgroundColor: 'var(--bg-tertiary)',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--border-light)',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)'
            }}>
              <strong>Recruiter Note:</strong> Official certificates and semester grade sheets are available for immediate verification upon request.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
