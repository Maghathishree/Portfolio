import React, { useState } from 'react';
import { Wallet, TrendingUp, AlertTriangle, CheckCircle, PieChart, Sparkles } from 'lucide-react';

export default function FinaFlowDemo() {
  const [expenses, setExpenses] = useState([
    { category: 'Dining Out', amount: 140, budget: 120, trend: 'Over' },
    { category: 'Subscriptions', amount: 45, budget: 50, trend: 'Normal' },
    { category: 'Groceries', amount: 210, budget: 250, trend: 'Optimal' },
    { category: 'Transit & Fuel', amount: 85, budget: 90, trend: 'Optimal' }
  ]);

  const [newCategory, setNewCategory] = useState('Weekend Entertainment');
  const [newAmount, setNewAmount] = useState('35');

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalBudget = expenses.reduce((acc, curr) => acc + curr.budget, 0);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newAmount || isNaN(newAmount) || Number(newAmount) <= 0) return;
    const amt = Number(newAmount);
    setExpenses([
      ...expenses,
      {
        category: newCategory,
        amount: amt,
        budget: amt + 20,
        trend: 'Added'
      }
    ]);
    setNewAmount('');
  };

  const getGeminiAdvice = () => {
    if (totalSpent > totalBudget) {
      return "Anomaly Alert: Discretionary dining exceeded your weekly target by $20. Suggest packing lunch for the upcoming 2 days to balance weekly surplus.";
    } else {
      return "On track! Weekly pace is 8.4% below monthly burn rate cap. Subscription to Cloud Storage renews in 4 days ($9.99).";
    }
  };

  return (
    <div className="demo-widget-container">
      <div className="demo-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Wallet size={18} color="#6366F1" />
          <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            Weekly Spending Replay — FinaFlow AI
          </span>
        </div>
        <span className="badge badge-lavender">Behavioral Analytics</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Week-to-Date</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-navy)' }}>${totalSpent}</div>
        </div>
        <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Budget Ceiling</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-secondary)' }}>${totalBudget}</div>
        </div>
        <div style={{ background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Upcoming Renewals</div>
          <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#4338CA' }}>1 Active</div>
        </div>
      </div>

      {/* Expense Ledger */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {expenses.map((item, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.5rem 0.75rem',
              background: '#FFFFFF',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.88rem'
            }}
          >
            <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.category}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>${item.amount}</span>
              <span style={{
                fontSize: '0.72rem',
                padding: '0.15rem 0.45rem',
                borderRadius: '4px',
                backgroundColor: item.amount > item.budget ? '#FEE2E2' : '#DCFCE7',
                color: item.amount > item.budget ? '#991B1B' : '#166534',
                fontWeight: 600
              }}>
                {item.amount > item.budget ? 'Over Budget' : 'Within Budget'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add simulated entry */}
      <form onSubmit={handleAddExpense} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          placeholder="Category name"
          style={{ flex: 1, padding: '0.45rem 0.65rem', fontSize: '0.85rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}
        />
        <input
          type="number"
          value={newAmount}
          onChange={(e) => setNewAmount(e.target.value)}
          placeholder="$ Amount"
          style={{ width: '90px', padding: '0.45rem 0.65rem', fontSize: '0.85rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}
        />
        <button type="submit" className="btn btn-secondary btn-sm" style={{ whiteSpace: 'nowrap' }}>
          + Add Entry
        </button>
      </form>

      {/* Gemini AI Feedback Banner */}
      <div style={{
        background: '#EEF2FF',
        border: '1px solid #C7D2FE',
        padding: '0.75rem 1rem',
        borderRadius: '6px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.65rem'
      }}>
        <Sparkles size={16} color="#4338CA" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
        <div style={{ fontSize: '0.85rem', color: '#1E1B4B', lineHeight: '1.5' }}>
          <strong>Gemini Behavioral Insight:</strong> {getGeminiAdvice()}
        </div>
      </div>
    </div>
  );
}
