import React from 'react';
import { Terminal, Database, Layout, Wrench } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  const categories = [
    {
      key: 'programming',
      title: 'Programming Language',
      icon: Terminal,
      skills: skillsData.programming,
      badgeText: 'Core Foundation'
    },
    {
      key: 'databases',
      title: 'Databases & Storage',
      icon: Database,
      skills: skillsData.databases,
      badgeText: 'Relational & Document'
    },
    {
      key: 'webDevelopment',
      title: 'Web Technologies',
      icon: Layout,
      skills: skillsData.webDevelopment,
      badgeText: 'Frontend & Backend'
    },
    {
      key: 'toolsAndPlatforms',
      title: 'Tools & Platforms',
      icon: Wrench,
      skills: skillsData.toolsAndPlatforms,
      badgeText: 'DevOps & Tooling'
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Competence</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-description">
            A verified, practical stack developed through academic coursework, internship projects, and hackathons. No artificial percentages or inflated claims.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.key} className="skill-category-card">
                <div className="category-header">
                  <div className="category-title-wrap">
                    <div className="category-icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3>{category.title}</h3>
                    </div>
                  </div>
                  <span className="category-count">{category.badgeText}</span>
                </div>

                <div className="skills-list">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-row">
                      <div className="skill-row-top">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-tag">{skill.level}</span>
                      </div>
                      <p className="skill-desc">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
