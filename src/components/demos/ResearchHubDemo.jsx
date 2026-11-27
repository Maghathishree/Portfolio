import React, { useState } from 'react';
import { BookOpen, Search, ArrowRight, Lightbulb, Compass, FileText } from 'lucide-react';

export default function ResearchHubDemo() {
  const [activeTab, setActiveTab] = useState('conclusion');

  const paperData = {
    title: "Deep Vision & Multi-Modal LLMs for Automated Foliar Disease Classification in Variable Field Conditions",
    authors: "M. Maghathishree, S. Raman, K. Vignesh (2025)",
    abstract: "Field-based agricultural disease detection suffers from illumination shifts, background soil noise, and occlusion. This paper investigates zero-shot vision-language alignment to classify foliar pathogens without intensive per-farm fine-tuning, achieving 91.4% top-1 accuracy across 12 crop varieties.",
    conclusion: "Vision-language foundation models drastically lower the barrier for real-world agricultural diagnostics, achieving strong transferability even on noisy smartphone camera captures. Pre-filtering soil noise via semantic segmentation improved overall F1 score by 6.8%.",
    futureDirections: [
      "Edge quantization: Compress models to sub-45MB ONNX weights for offline field operation.",
      "Linguistic localization: Synthesizing regional dialect vernacular into conversational audio feedback.",
      "Multi-temporal tracking: Linking successive photographic scans to evaluate disease progression rates over time."
    ]
  };

  return (
    <div className="alvin-demo-box">
      <div className="alvin-demo-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BookOpen size={16} color="#0D9488" />
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Research Paper Explorer · Sample Interface
          </span>
        </div>
        <span className="alvin-demo-badge">Prepared Demonstration</span>
      </div>

      <div style={{ padding: '1rem', background: '#FFFFFF', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '0.85rem' }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          PAPER ID: RES-2025-088 • Open Access
        </span>
        <h5 style={{ fontSize: '0.96875rem', color: 'var(--text-primary)', margin: '0.25rem 0 0.2rem', lineHeight: '1.35' }}>
          {paperData.title}
        </h5>
        <div style={{ fontSize: '0.785rem', color: 'var(--text-muted)' }}>
          {paperData.authors}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveTab('abstract')}
          className={`alvin-tab-btn ${activeTab === 'abstract' ? 'active' : ''}`}
        >
          <FileText size={13} />
          <span>Abstract</span>
        </button>
        <button
          onClick={() => setActiveTab('conclusion')}
          className={`alvin-tab-btn ${activeTab === 'conclusion' ? 'active' : ''}`}
        >
          <Lightbulb size={13} />
          <span>Extracted Conclusion</span>
        </button>
        <button
          onClick={() => setActiveTab('future')}
          className={`alvin-tab-btn ${activeTab === 'future' ? 'active' : ''}`}
        >
          <Compass size={13} />
          <span>Future Research Directions</span>
        </button>
      </div>

      {/* Tab Content Area */}
      <div style={{ minHeight: '110px', background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-subtle)', fontSize: '0.875rem', lineHeight: '1.6' }}>
        {activeTab === 'abstract' && (
          <div>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.3rem', fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Paper Abstract
            </strong>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{paperData.abstract}</p>
          </div>
        )}

        {activeTab === 'conclusion' && (
          <div>
            <strong style={{ color: '#0F766E', display: 'block', marginBottom: '0.3rem', fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Key Conclusion & Core Finding
            </strong>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>{paperData.conclusion}</p>
          </div>
        )}

        {activeTab === 'future' && (
          <div>
            <strong style={{ color: '#4338CA', display: 'block', marginBottom: '0.4rem', fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Opportunities for Further Exploration
            </strong>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {paperData.futureDirections.map((dir, i) => (
                <li key={i} style={{ color: 'var(--text-secondary)' }}>{dir}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
