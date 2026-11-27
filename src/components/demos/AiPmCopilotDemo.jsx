import React, { useState } from 'react';
import { Layers, CheckSquare, AlertTriangle, Users, FileCheck, ArrowRight } from 'lucide-react';

export default function AiPmCopilotDemo() {
  const [activeArtifact, setActiveArtifact] = useState('charter');

  const artifacts = {
    charter: {
      title: "Project Charter: Distributed Food Inventory Engine",
      team: "Team Size: 6 Members (Infosys Springboard 7.0)",
      sections: [
        { label: "Objective", value: "Develop an AI-assisted food inventory coordination platform reducing commercial edible wastage within sub-5-minute SLA." },
        { label: "Scope", value: "REST API services (FastAPI), MongoDB schema lifecycle, JWT security, and interactive coordination frontend." },
        { label: "Deliverables", value: "OpenAPI Documentation, JWT middleware, Geo-distance matching queries, and test coverage suite." }
      ]
    },
    sprint: {
      title: "Sprint 3: Velocity & Task Orchestration",
      team: "Current Sprint: 14 Story Points Planned / 12 Completed",
      sections: [
        { label: "In Progress", value: "JWT Role Middleware validation across remote client endpoints (Owner: Maghathishree M)." },
        { label: "Completed", value: "FastAPI CRUD routes for perishable inventory batch models with timestamp tracking." },
        { label: "Review", value: "Atomic find_and_modify concurrency locks for duplicate NGO claims." }
      ]
    },
    risk: {
      title: "Risk Assessment & Mitigation Matrix",
      team: "Risk Level: Low-to-Moderate (Mitigated)",
      sections: [
        { label: "Risk Flag", value: "Concurrent donor batch claims leading to race condition." },
        { label: "Impact", value: "High - multiple volunteers dispatched to the same pickup location." },
        { label: "Mitigation", value: "Enforced database-level atomic conditional updates ({ status: 'AVAILABLE' }) returning HTTP 409 on race." }
      ]
    }
  };

  const current = artifacts[activeArtifact];

  return (
    <div className="alvin-demo-box">
      <div className="alvin-demo-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Layers size={16} color="#0284C7" />
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Project Management Workspace · Illustrative Preview
          </span>
        </div>
        <span className="alvin-demo-badge">Artifact Preview</span>
      </div>

      {/* Artifact Category Tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveArtifact('charter')}
          className={`alvin-tab-btn ${activeArtifact === 'charter' ? 'active' : ''}`}
        >
          <FileCheck size={13} />
          <span>Project Charter</span>
        </button>
        <button
          onClick={() => setActiveArtifact('sprint')}
          className={`alvin-tab-btn ${activeArtifact === 'sprint' ? 'active' : ''}`}
        >
          <CheckSquare size={13} />
          <span>Sprint Roadmap</span>
        </button>
        <button
          onClick={() => setActiveArtifact('risk')}
          className={`alvin-tab-btn ${activeArtifact === 'risk' ? 'active' : ''}`}
        >
          <AlertTriangle size={13} />
          <span>Risk Matrix</span>
        </button>
      </div>

      {/* Document Preview Card */}
      <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
          <h5 style={{ fontSize: '0.90625rem', color: 'var(--text-primary)', margin: 0, fontWeight: 700 }}>
            {current.title}
          </h5>
          <span style={{ fontSize: '0.72rem', color: 'var(--accent-teal-dark)', background: 'var(--accent-teal-subtle)', padding: '0.15rem 0.5rem', borderRadius: '4px', fontWeight: 600 }}>
            {current.team}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {current.sections.map((sec, idx) => (
            <div key={idx} style={{ background: 'var(--bg-primary)', padding: '0.55rem 0.75rem', borderRadius: '6px', fontSize: '0.8125rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--accent-navy)', marginRight: '0.4rem' }}>
                {sec.label}:
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>
                {sec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
