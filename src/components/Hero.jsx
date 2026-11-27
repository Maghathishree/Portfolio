import React, { useState } from 'react';
import { ArrowDown, MapPin, GraduationCap, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SixtySecondModal from './SixtySecondModal';

export default function Hero() {
  const [showBriefIntroModal, setShowBriefIntroModal] = useState(false);

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Heading & Narrative */}
          <div className="hero-content">
            <div className="hero-eyebrow-tag">
              <span className="pulse-dot"></span>
              <span>{personalInfo.taglineRole}</span>
            </div>

            <h1 className="hero-title" style={{ whiteSpace: 'pre-line' }}>
              {personalInfo.heroHeading}
            </h1>

            <p className="hero-intro-text">
              {personalInfo.heroIntro}
            </p>

            <div className="hero-actions">
              <a href="#work" className="btn btn-primary" style={{ gap: '0.45rem' }}>
                <span>Explore my work</span>
                <ArrowDown size={14} />
              </a>

              <button
                onClick={() => setShowBriefIntroModal(true)}
                className="btn btn-secondary"
                aria-label="Brief intro"
                style={{ gap: '0.45rem' }}
              >
                <Sparkles size={14} color="var(--accent-teal)" />
                <span>Brief intro</span>
              </button>
            </div>

            {/* Quick Metadata Row */}
            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <MapPin size={13} color="var(--accent-teal)" />
                <span>{personalInfo.location}</span>
              </div>
              <span className="hero-meta-divider">•</span>
              <div className="hero-meta-item">
                <GraduationCap size={13} color="var(--accent-teal)" />
                <span>{personalInfo.classOf}</span>
              </div>
              <span className="hero-meta-divider">•</span>
              <div className="hero-meta-item">
                <span className="hero-cgpa-pill">CGPA {personalInfo.cgpa}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Maghathishree's Official Photograph */}
          <div className="hero-photo-wrapper">
            <div className="photo-card">
              <div className="photo-img-container">
                <img
                  src="/maghathishree.jpg"
                  alt="Maghathishree M — Developer"
                  className="hero-img"
                  loading="eager"
                />
              </div>
              <div className="photo-caption">
                <div className="photo-caption-info">
                  <h4>{personalInfo.name}</h4>
                  <p>Thiagarajar College of Engineering</p>
                </div>
                <div className="photo-pill">TCE Madurai</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBriefIntroModal && (
        <SixtySecondModal onClose={() => setShowBriefIntroModal(false)} />
      )}
    </section>
  );
}
