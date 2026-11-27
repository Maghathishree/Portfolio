import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 style={{ fontSize: '1.15rem' }}>{personalInfo.name}</h3>
            <p style={{ fontSize: '0.84rem' }}>
              Thiagarajar College of Engineering, Madurai · Class of 2028
            </p>
            <div style={{ marginTop: '0.5rem', fontSize: '0.785rem', color: '#94A3B8', fontStyle: 'italic' }}>
              "{personalInfo.personalityNote}"
            </div>
          </div>

          <div className="footer-social-links">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-icon-link"
              aria-label="Send Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {personalInfo.name}. Designed & Built with focus on engineering craft.</p>
          <button onClick={scrollToTop} className="back-to-top-btn" aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
