import React, { useState } from 'react';
import { Bug, Search, Wrench, Lightbulb, CheckCircle2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { engineeringChallenges } from '../data/portfolioData';

export default function EngineeringChallenges() {
  const [filter, setFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState('challenge-1');

  const filteredChallenges = engineeringChallenges.filter(c => {
    if (filter === 'ALL') return true;
    if (filter === 'BUGS') return c.category.includes('Historical Bug');
    if (filter === 'IMPROVEMENTS') return c.category.includes('Enhancement');
    return true;
  });

  return (
    <section id="challenges" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Engineering Post-Mortems</span>
          <h2 className="section-title">Engineering Challenges & Lessons Learned</h2>
          <p className="section-description">
            Transparent post-mortems of real bugs, race conditions, and optimization bottlenecks encountered while building my projects—and how I systematically investigated and resolved them.
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.65rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setFilter('ALL')}
            className={`btn btn-sm ${filter === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
          >
            All Debugging Cases ({engineeringChallenges.length})
          </button>
          <button
            onClick={() => setFilter('BUGS')}
            className={`btn btn-sm ${filter === 'BUGS' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Confirmed Historical Bugs (3)
          </button>
          <button
            onClick={() => setFilter('IMPROVEMENTS')}
            className={`btn btn-sm ${filter === 'IMPROVEMENTS' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Proactive Architectural Enhancements (1)
          </button>
        </div>

        {/* Challenges Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredChallenges.map((item) => {
            const isExpanded = expandedId === item.id;
            const isBug = item.category.includes('Historical Bug');

            return (
              <div
                key={item.id}
                style={{
                  background: 'var(--bg-secondary)',
                  border: isExpanded ? '1px solid var(--accent-teal)' : '1px solid var(--border-light)',
                  borderRadius: 'var(--border-radius-lg)',
                  boxShadow: isExpanded ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  transition: 'all var(--transition-normal)',
                  overflow: 'hidden'
                }}
              >
                {/* Header Bar */}
                <div
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                  style={{
                    padding: '1.5rem 1.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    background: isExpanded ? 'var(--bg-primary)' : 'transparent'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '8px',
                      backgroundColor: isBug ? '#FEE2E2' : '#EEF2FF',
                      color: isBug ? '#DC2626' : '#4338CA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {isBug ? <Bug size={18} /> : <Lightbulb size={18} />}
                    </div>

                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          {item.project}
                        </span>
                        <span style={{
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: isBug ? '#FEE2E2' : '#E0E7FF',
                          color: isBug ? '#991B1B' : '#3730A3'
                        }}>
                          {item.badge}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: 0 }}>
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    className="modal-close-btn"
                    style={{ border: 'none', background: 'transparent' }}
                    aria-label="Toggle Challenge Details"
                  >
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>

                {/* Expanded Details Body */}
                {isExpanded && (
                  <div style={{ padding: '1.75rem', borderTop: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                      {/* What Happened */}
                      <div style={{ background: 'var(--bg-primary)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#991B1B', fontWeight: 600, fontSize: '0.9rem' }}>
                          <AlertCircle size={16} />
                          <span>What Happened (Symptom)</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.55', margin: 0 }}>
                          {item.symptom}
                        </p>
                      </div>

                      {/* Root Cause */}
                      <div style={{ background: 'var(--bg-primary)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#D97706', fontWeight: 600, fontSize: '0.9rem' }}>
                          <Search size={16} />
                          <span>Root Cause</span>
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.55', margin: 0 }}>
                          {item.rootCause}
                        </p>
                      </div>
                    </div>

                    {/* How Investigated & Resolved */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                      <div>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Search size={16} color="var(--accent-teal)" />
                          <span>Investigation Methodology</span>
                        </h4>
                        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                          {item.investigation}
                        </p>
                      </div>

                      <div>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <Wrench size={16} color="var(--accent-teal)" />
                          <span>Resolution & Implementation</span>
                        </h4>
                        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                          {item.resolution}
                        </p>
                      </div>
                    </div>

                    {/* What I Learned */}
                    <div style={{
                      padding: '1rem 1.25rem',
                      background: '#F0FDF4',
                      border: '1px solid #BBF7D0',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem'
                    }}>
                      <CheckCircle2 size={18} color="#166534" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                      <div style={{ fontSize: '0.9rem', color: '#14532D', lineHeight: '1.55' }}>
                        <strong>Engineering Takeaway:</strong> {item.whatILearned}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
