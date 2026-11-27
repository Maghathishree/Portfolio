import React, { useState } from 'react';
import { UtensilsCrossed, Clock, Check, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';

export default function FoodRedistributionDemo() {
  const [batches, setBatches] = useState([
    {
      id: 'BATCH-409',
      donor: 'Grand Horizon Banquet',
      item: 'Packaged Meal Trays (Vegetarian)',
      quantity: '45 portions',
      expiryHours: 3.5,
      urgency: 'HIGH',
      status: 'AVAILABLE'
    },
    {
      id: 'BATCH-410',
      donor: 'Metro Fresh Supermarket',
      item: 'Fresh Produce & Bread Baskets',
      quantity: '28 kg',
      expiryHours: 6.0,
      urgency: 'MEDIUM',
      status: 'AVAILABLE'
    }
  ]);

  const [matchedLog, setMatchedLog] = useState(null);

  const handleClaim = (batchId) => {
    setBatches(batches.map(b => b.id === batchId ? { ...b, status: 'CLAIMED' } : b));
    const target = batches.find(b => b.id === batchId);
    setMatchedLog({
      batch: target.item,
      ngo: 'Anbu Illam Community Kitchen (NGO-44)',
      distance: '2.8 km away',
      transitTime: '11 mins transit',
      timestamp: new Date().toLocaleTimeString()
    });
  };

  return (
    <div className="demo-widget-container">
      <div className="demo-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <UtensilsCrossed size={18} color="#0284C7" />
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            Real-Time Surplus Matching — Infosys Springboard
          </span>
        </div>
        <span className="badge badge-outline" style={{ color: '#0369A1', borderColor: '#BAE6FD', background: '#F0F9FF' }}>
          FastAPI & MongoDB GeoIndex
        </span>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
        Simulates atomic surplus locking and proximity dispatch between commercial donors and non-profit kitchens.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
        {batches.map((batch) => (
          <div
            key={batch.id}
            style={{
              padding: '0.85rem 1rem',
              borderRadius: '8px',
              border: '1px solid var(--border-light)',
              backgroundColor: batch.status === 'CLAIMED' ? '#F8FAFC' : '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {batch.id} • {batch.donor}
                </span>
                <h5 style={{ fontSize: '0.98rem', color: 'var(--text-primary)', margin: '0.1rem 0' }}>
                  {batch.item}
                </h5>
              </div>
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                padding: '0.2rem 0.5rem',
                borderRadius: '4px',
                backgroundColor: batch.urgency === 'HIGH' ? '#FEE2E2' : '#FEF3C7',
                color: batch.urgency === 'HIGH' ? '#991B1B' : '#92400E'
              }}>
                Expires in {batch.expiryHours}h
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.4rem', borderTop: '1px dashed var(--border-subtle)' }}>
              <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                <strong>Volume:</strong> {batch.quantity}
              </span>

              {batch.status === 'AVAILABLE' ? (
                <button
                  onClick={() => handleClaim(batch.id)}
                  className="btn btn-primary btn-sm"
                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.785rem' }}
                >
                  <span>Simulate Proximity Match</span>
                  <ArrowRight size={13} />
                </button>
              ) : (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: '#166534', fontWeight: 600 }}>
                  <Check size={14} />
                  <span>Matched & Locked</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {matchedLog && (
        <div style={{
          background: '#F0FDF4',
          border: '1px solid #BBF7D0',
          padding: '0.85rem 1rem',
          borderRadius: '6px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#166534', fontWeight: 600, fontSize: '0.85rem' }}>
            <ShieldCheck size={16} />
            <span>Atomic Lock Acknowledged (HTTP 200 OK)</span>
          </div>
          <p style={{ fontSize: '0.825rem', color: '#14532D', margin: 0 }}>
            Matched <strong>{matchedLog.batch}</strong> to <strong>{matchedLog.ngo}</strong> ({matchedLog.distance}, {matchedLog.transitTime}). Digital dispatch token generated at {matchedLog.timestamp}.
          </p>
        </div>
      )}
    </div>
  );
}
