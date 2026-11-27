import React, { useState } from 'react';
import { GitPullRequest, GitMerge, ExternalLink, Users, Mic, CheckCircle2, Building2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { beyondTheCodeData } from '../data/portfolioData';

export default function BeyondTheCode() {
  const [activeTedxTab, setActiveTedxTab] = useState('speaker');

  const gssocItem = beyondTheCodeData.find(i => i.id === 'gssoc') || beyondTheCodeData[0];
  const placementItem = beyondTheCodeData.find(i => i.id === 'placement-rep') || beyondTheCodeData[1];
  const tedxItem = beyondTheCodeData.find(i => i.id === 'tedx-tce') || beyondTheCodeData[2];

  return (
    <section id="beyond" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-eyebrow">Impact Beyond Development</span>
          <h2 className="section-title">
            Beyond the Code
          </h2>
          <p className="section-description">
            "Because building things isn't the only way I like to make an impact."
          </p>
        </div>

        {/* Editorial Experience Grid: 3 Clean, Professional Monochromatic Cards */}
        <div className="beyond-grid">
          {/* =========================================================================
              CARD 1: OPEN SOURCE (GSSoC)
              ========================================================================= */}
          <article className="beyond-card">
            {/* Top Eyebrow & Year */}
            <div className="beyond-card-header">
              <span className="beyond-badge">
                <GitPullRequest size={12} />
                <span>{gssocItem.category}</span>
              </span>
              <span className="beyond-year">{gssocItem.year}</span>
            </div>

            {/* Role & Org */}
            <h3 className="beyond-card-title">{gssocItem.role}</h3>
            <div className="beyond-card-org">{gssocItem.organization}</div>

            <p className="beyond-card-desc">
              {gssocItem.description}
            </p>

            {/* Section: What I Gained */}
            <div className="beyond-gained-box">
              <h4 className="beyond-gained-title">
                <CheckCircle2 size={14} className="beyond-title-icon" />
                <span>{gssocItem.sectionTitle}</span>
              </h4>
              <ul className="beyond-gained-list">
                {gssocItem.keyPoints.map((point, idx) => (
                  <li key={idx} className="beyond-gained-item">
                    <span className="beyond-bullet"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Detail: GitHub Contribution & Merged PR Box */}
            <div className="beyond-interactive-box">
              <div className="beyond-interactive-header">
                <div className="beyond-interactive-title-group">
                  <GithubIcon size={14} />
                  <span>girlscript/gssoc-contributions</span>
                </div>
                <span className="beyond-pr-badge-merged">
                  <GitMerge size={11} />
                  <span>Merged</span>
                </span>
              </div>

              <div className="beyond-code-snippet">
                fix(sync): resolve race condition in state updater #142
              </div>

              <div className="beyond-interactive-footer">
                <span className="beyond-interactive-meta">
                  +128 −34 lines verified
                </span>
                <a
                  href={gssocItem.interactive.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="beyond-btn-link"
                >
                  <span>View Contributions</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </article>

          {/* =========================================================================
              CARD 2: LEADERSHIP (PLACEMENT REP)
              ========================================================================= */}
          <article className="beyond-card">
            {/* Top Eyebrow & Year */}
            <div className="beyond-card-header">
              <span className="beyond-badge">
                <Users size={12} />
                <span>{placementItem.category}</span>
              </span>
              <span className="beyond-year">{placementItem.year}</span>
            </div>

            {/* Role & Org */}
            <h3 className="beyond-card-title">{placementItem.role}</h3>
            <div className="beyond-card-org">{placementItem.organization}</div>

            <p className="beyond-card-desc">
              {placementItem.description}
            </p>

            {/* Section: What I Handle */}
            <div className="beyond-gained-box">
              <h4 className="beyond-gained-title">
                <CheckCircle2 size={14} className="beyond-title-icon" />
                <span>{placementItem.sectionTitle}</span>
              </h4>
              <ul className="beyond-gained-list">
                {placementItem.keyPoints.map((point, idx) => (
                  <li key={idx} className="beyond-gained-item">
                    <span className="beyond-bullet"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Coordination Highlights Box */}
            <div className="beyond-interactive-box">
              <div className="beyond-interactive-header">
                <div className="beyond-interactive-title-group">
                  <Building2 size={14} />
                  <span>Placement & Career Cell</span>
                </div>
                <span className="beyond-status-badge">
                  Active
                </span>
              </div>

              <div className="beyond-editorial-snippet">
                Coordinating with recruiters and students to streamline placement communication.
              </div>

              <div className="beyond-interactive-footer">
                <span className="beyond-interactive-meta">Thiagarajar College of Engineering</span>
                <span className="beyond-interactive-meta">IT Cohort</span>
              </div>
            </div>
          </article>

          {/* =========================================================================
              CARD 3: COMMUNICATION (TEDxTCE)
              ========================================================================= */}
          <article className="beyond-card">
            {/* Top Eyebrow & Year */}
            <div className="beyond-card-header">
              <span className="beyond-badge">
                <Mic size={12} />
                <span>{tedxItem.category}</span>
              </span>
              <span className="beyond-year">{tedxItem.year}</span>
            </div>

            {/* Role & Org */}
            <h3 className="beyond-card-title">{tedxItem.role}</h3>
            <div className="beyond-card-org">{tedxItem.organization}</div>

            <p className="beyond-card-desc">
              {tedxItem.description}
            </p>

            {/* Section: What I Gained */}
            <div className="beyond-gained-box">
              <h4 className="beyond-gained-title">
                <CheckCircle2 size={14} className="beyond-title-icon" />
                <span>{tedxItem.sectionTitle}</span>
              </h4>
              <ul className="beyond-gained-list">
                {tedxItem.keyPoints.map((point, idx) => (
                  <li key={idx} className="beyond-gained-item">
                    <span className="beyond-bullet"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Detail: TEDx Stage Event Card & Run-of-Show Preview */}
            <div className="beyond-interactive-box">
              <div className="beyond-interactive-header">
                <div className="beyond-interactive-title-group">
                  <span className="beyond-tedx-tag">
                    TEDxTCE
                  </span>
                  <span>Live Stage Host</span>
                </div>
                <span className="beyond-interactive-meta">
                  500+ Attendees
                </span>
              </div>

              {/* Event Run-of-Show Toggle Tabs */}
              <div className="beyond-tedx-tabs-row">
                <button
                  onClick={() => setActiveTedxTab('speaker')}
                  className={`beyond-tedx-tab ${activeTedxTab === 'speaker' ? 'active' : ''}`}
                  type="button"
                >
                  Speaker Transitions
                </button>
                <button
                  onClick={() => setActiveTedxTab('engagement')}
                  className={`beyond-tedx-tab ${activeTedxTab === 'engagement' ? 'active' : ''}`}
                  type="button"
                >
                  Audience Pacing
                </button>
              </div>

              {/* Interactive Cue Card Display */}
              <div className="beyond-cue-card">
                {activeTedxTab === 'speaker' ? (
                  <span>
                    <strong>Stage Protocol:</strong> Introduced 6 distinguished keynote thinkers, managed on-cue transitions, and held schedule precision.
                  </span>
                ) : (
                  <span>
                    <strong>Audience Engagement:</strong> Moderated live interactive pauses and maintained dynamic energy across all auditorium tiers.
                  </span>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
