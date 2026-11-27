import React, { useState } from 'react';
import { Mail, MapPin, Copy, Check, ExternalLink, Download, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem' }}>
          <span className="section-eyebrow">Contact & Collaboration</span>
          <h2 className="section-title">
            Let's build something meaningful together.
          </h2>
          <p className="section-description">
            Whether you have an internship opportunity, a project to collaborate on, or wish to connect regarding software engineering and applied AI, I'd love to hear from you.
          </p>
        </div>

        {/* Direct Channels Cards */}
        <div
          style={{
            maxWidth: '740px',
            margin: '0 auto',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--border-radius-lg)',
            padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.75rem'
            }}
          >
            {/* Email Channel */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div className="contact-icon-box">
                <Mail size={18} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="contact-item-label">Direct Email</span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="contact-item-val"
                  style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: '0.5rem', width: 'fit-content', padding: '0.3rem 0.75rem', fontSize: '0.8rem', gap: '0.4rem' }}
                >
                  {copiedEmail ? <Check size={13} color="#0D9488" /> : <Copy size={13} />}
                  <span>{copiedEmail ? 'Copied to Clipboard' : 'Copy Email Address'}</span>
                </button>
              </div>
            </div>

            {/* LinkedIn Channel */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div className="contact-icon-box">
                <LinkedinIcon size={18} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="contact-item-label">LinkedIn</span>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item-val"
                  style={{ fontSize: '0.9375rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <span>maghathishree-m</span>
                  <ExternalLink size={13} />
                </a>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  Professional network & career updates
                </span>
              </div>
            </div>

            {/* GitHub Channel */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div className="contact-icon-box">
                <GithubIcon size={18} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="contact-item-label">GitHub</span>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item-val"
                  style={{ fontSize: '0.9375rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <span>Maghathishree</span>
                  <ExternalLink size={13} />
                </a>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                  Open-source projects & codebases
                </span>
              </div>
            </div>

            {/* Academic Institution & Location */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div className="contact-icon-box">
                <GraduationCap size={18} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="contact-item-label">Campus & Location</span>
                <span style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {personalInfo.college}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <MapPin size={12} color="var(--accent-teal)" />
                  <span>{personalInfo.location}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Résumé Action Row */}
          <div
            style={{
              marginTop: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%'
            }}
          >
            <a
              href={personalInfo.resumePdf}
              download="Maghathishree_M_Resume.pdf"
              className="btn btn-primary btn-sm"
              style={{ gap: '0.45rem', padding: '0.55rem 1.4rem' }}
            >
              <Download size={14} />
              <span>Download PDF Résumé</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
