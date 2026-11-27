import React from 'react';
import { Users, Mic, GitPullRequest, Award } from 'lucide-react';
import { leadershipData } from '../data/portfolioData';

export default function Leadership() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Users':
        return <Users size={22} />;
      case 'Mic':
        return <Mic size={22} />;
      case 'GitPullRequest':
        return <GitPullRequest size={22} />;
      default:
        return <Award size={22} />;
    }
  };

  return (
    <section id="leadership" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Engagement & Service</span>
          <h2 className="section-title">Leadership & Activities</h2>
          <p className="section-description">
            Demonstrating ownership, public speaking, open-source collaboration, and community service.
          </p>
        </div>

        <div className="leadership-grid">
          {leadershipData.map((item, index) => (
            <div key={index} className="leadership-card">
              <div className="lead-icon-box">
                {getIcon(item.icon)}
              </div>
              <span className="lead-category-chip">{item.category}</span>
              <h3>{item.title}</h3>
              <div className="lead-org">{item.organization}</div>
              <p className="lead-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
