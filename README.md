import React from 'react';

// Shows the regulatory headers returned by any API call — required by directive.
export default function RegulatoryStatus({ regulatory, compact = false }) {
  if (!regulatory) return null;

  const items = [
    { k: 'Regulatory Status', v: regulatory.status,    tone: 'copper' },
    { k: 'Data Residency',    v: regulatory.residency, tone: 'blue' },
    { k: 'HITL Required',     v: regulatory.hitl,      tone: regulatory.hitl === 'true' ? 'copper' : 'blue' },
  ];

  return (
    <div style={{
      marginTop: '1rem',
      padding: compact ? '0.6rem 0.8rem' : '1rem 1.2rem',
      background: 'var(--bg-abyss)',
      border: '1px solid var(--bg-line)',
      borderLeft: '2px solid var(--copper-500)',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.7rem',
    }}>
      <div style={{ color: 'var(--ink-500)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.5rem', fontSize: '0.62rem' }}>
        Response Headers · BDL Oversight Envelope
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem' }}>
        {items.map(it => (
          <div key={it.k} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ color: 'var(--ink-500)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{it.k}</span>
            <span style={{ color: it.tone === 'copper' ? 'var(--copper-300)' : 'var(--blue-300)', fontSize: '0.72rem', wordBreak: 'break-all' }}>
              {it.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
