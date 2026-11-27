import React, { useState } from 'react';
import { Sprout, Volume2, Globe } from 'lucide-react';

export default function AgriAssistDemo() {
  const [language, setLanguage] = useState('english');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const localizedContent = {
    english: {
      cropTitle: "Optimal Crop: Wheat (PBW 826) & Mustard",
      soilAnalysis: "Loamy-Alluvial soil with balanced nitrogen reserve (NPK 4:2:1). Ideal sowing window: Early November.",
      diseaseScan: "Leaf Scan: Minor Yellow Rust (Puccinia striiformis) detected in early stages.",
      remedy: "Recommendation: Apply Propiconazole 25% EC @ 1ml/Litre water during calm morning hours.",
      audioText: "Recommended crop for your field is PBW 826 Wheat. Early yellow rust detected on foliage. Apply Propiconazole spray."
    },
    punjabi: {
      cropTitle: "ਸਿਫ਼ਾਰਿਸ਼ ਕੀਤੀ ਫ਼ਸਲ: ਕਣਕ (PBW 826) ਅਤੇ ਸਰ੍ਹੋਂ",
      soilAnalysis: "ਦਰਮਿਆਨੀ ਚੀਕਣੀ ਅਤੇ ਜਲੋਢ ਮਿੱਟੀ (NPK ਸੰਤੁਲਿਤ)। ਬਿਜਾਈ ਦਾ ਅਨੁਕੂਲ ਸਮਾਂ: ਨਵੰਬਰ ਦੇ ਪਹਿਲੇ ਹਫ਼ਤੇ।",
      diseaseScan: "ਪੱਤਿਆਂ ਦੀ ਜਾਂਚ: ਪੀਲੀ ਕੁੰਗੀ (Yellow Rust) ਦੇ ਸ਼ੁਰੂਆਤੀ ਲੱਛਣ ਦਿਖਾਈ ਦਿੱਤੇ।",
      remedy: "ਸੁਝਾਅ: ਪ੍ਰੋਪੀਕੋਨਾਜ਼ੋਲ 25% ਈ.ਸੀ. ਦਾ 1 ਮਿ.ਲੀ. ਪ੍ਰਤੀ ਲੀਟਰ ਪਾਣੀ ਵਿੱਚ ਮਿਲਾ ਕੇ ਛਿੜਕਾਅ ਕਰੋ।",
      audioText: "ਤੁਹਾਡੇ ਖੇਤ ਲਈ ਸਿਫ਼ਾਰਿਸ਼ ਕੀਤੀ ਫ਼ਸਲ ਕਣਕ PBW 826 ਹੈ। ਪੀਲੀ ਕੁੰਗੀ ਦੇ ਹਲਕੇ ਲੱਛਣ ਮਿਲੇ ਹਨ।"
    }
  };

  const current = localizedContent[language];

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(current.audioText);
      utterance.lang = language === 'punjabi' ? 'pa-IN' : 'en-IN';
      utterance.rate = 0.95;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="alvin-demo-box">
      <div className="alvin-demo-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sprout size={16} color="#059669" />
          <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Regional Farmer Advisory · Interactive Demonstration
          </span>
        </div>
        <span className="alvin-demo-badge">Simulated Preview</span>
      </div>

      {/* Language Toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          <Globe size={14} color="var(--accent-teal)" />
          <span>Select Language:</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem' }}>
          <button
            onClick={() => setLanguage('english')}
            className={`alvin-lang-chip ${language === 'english' ? 'active' : ''}`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('punjabi')}
            className={`alvin-lang-chip ${language === 'punjabi' ? 'active' : ''}`}
          >
            ਪੰਜਾਬੀ (Punjabi)
          </button>
        </div>
      </div>

      {/* Recommendation Card */}
      <div style={{ background: '#FFFFFF', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-light)', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
          <h5 style={{ fontSize: '0.96875rem', color: 'var(--accent-navy)', margin: 0, fontWeight: 700 }}>
            {current.cropTitle}
          </h5>
          <span className="badge badge-teal" style={{ fontSize: '0.7rem' }}>96% Viability</span>
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0 0 0.6rem', lineHeight: '1.5' }}>
          {current.soilAnalysis}
        </p>

        <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', padding: '0.6rem 0.8rem', borderRadius: '6px' }}>
          <div style={{ fontSize: '0.8rem', color: '#92400E', fontWeight: 600, marginBottom: '0.15rem' }}>
            {current.diseaseScan}
          </div>
          <div style={{ fontSize: '0.785rem', color: '#78350F' }}>
            {current.remedy}
          </div>
        </div>
      </div>

      {/* Audio Playback Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.4rem', borderTop: '1px dashed var(--border-light)', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Audio accessibility powered by Text-to-Speech synthesis
        </span>
        <button
          onClick={handleSpeak}
          className="btn btn-secondary btn-sm"
          style={{ gap: '0.35rem', padding: '0.35rem 0.75rem' }}
        >
          <Volume2 size={13} color={isPlayingAudio ? '#059669' : 'currentColor'} />
          <span>{isPlayingAudio ? 'Stop Narration' : 'Listen Voice Advice'}</span>
        </button>
      </div>
    </div>
  );
}
