import React, { useState, useEffect } from 'react';
import { ALL_MODULES } from '../data/modules.js';
import CedarMark from '../components/CedarMark.jsx';

// Seeded demo participants — Montreal + Beirut pairing per directive
const INITIAL_PARTICIPANTS = [
  { id: 'p1', name: 'R. Haddad',      role: 'Diaspora Developer', location: 'Montreal, QC',  side: 'diaspora', status: 'active' },
  { id: 'p2', name: 'N. Khoury',      role: 'Local Counsel',      location: 'Beirut, LB',    side: 'local',    status: 'active' },
  { id: 'p3', name: 'M. Saliba',      role: 'BDL Observer',       location: 'Hamra, LB',     side: 'regulator',status: 'observing' },
];

const SEED_LOG = [
  { t: '—03:42', who: 'R. Haddad',  tag: 'DEPLOY',   msg: 'Pushed v2.3 of CTS validator to L-Cloud sandbox.' },
  { t: '—03:28', who: 'N. Khoury',  tag: 'REVIEW',   msg: 'Flagged clause 4.2 — conflicts with Article 89 of CoC.' },
  { t: '—03:11', who: 'SYSTEM',     tag: 'HITL',     msg: 'Mandatory signature captured for Legal Agent output #4821.' },
  { t: '—02:58', who: 'M. Saliba',  tag: 'OBSERVE',  msg: 'Audit trail cursor synced. No anomalies.' },
  { t: '—02:45', who: 'R. Haddad',  tag: 'FX',       msg: 'Exit-rights tag issued for $18,500 fresh inflow.' },
];

export default function Command() {
  const [log, setLog] = useState(SEED_LOG);
  const [draft, setDraft] = useState('');
  const [selectedModule, setSelectedModule] = useState(ALL_MODULES[0].id);
  const [beirutTime, setBeirutTime] = useState('');
  const [montrealTime, setMontrealTime] = useState('');

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setBeirutTime(d.toLocaleTimeString('en-GB', { timeZone: 'Asia/Beirut',        hour: '2-digit', minute: '2-digit' }));
      setMontrealTime(d.toLocaleTimeString('en-GB', { timeZone: 'America/Montreal', hour: '2-digit', minute: '2-digit' }));
    };
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  const post = () => {
    if (!draft.trim()) return;
    const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Beirut', hour: '2-digit', minute: '2-digit' });
    setLog([{ t: now, who: 'You', tag: 'NOTE', msg: draft }, ...log]);
    setDraft('');
  };

  return (
    <section style={{ padding: '3rem 0 5rem' }}>
      <div className="container">
        <div className="kicker">Unified Command Center</div>
        <h1 style={{ marginTop: '1rem', maxWidth: '26ch' }}>
          Montreal &times; Beirut, on one <em style={{ color: 'var(--copper-300)' }}>legally-waived</em> workspace.
        </h1>
        <p style={{ marginTop: '1.2rem', maxWidth: '60ch' }}>
          Collaborative sandbox sessions are time-boxed and governed by the NCEI sandbox license.
          Every action is logged to the immutable audit ledger for BDL review.
        </p>

        {/* Two-clock strip */}
        <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <ClockCard zone="Beirut"    time={beirutTime}    note="Local · Primary jurisdiction" />
          <ClockCard zone="Montreal"  time={montrealTime}  note="Diaspora node" />
          <SessionCard />
        </div>

        {/* Layout: modules | workspace | participants */}
        <div style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'minmax(0, 260px) 1fr minmax(0, 300px)', gap: '1.5rem' }} className="command-grid">
          {/* LEFT: module selector */}
          <aside className="card" style={{ padding: '1.2rem' }}>
            <div className="eyebrow" style={{ marginBottom: '1rem' }}>Active Modules</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {ALL_MODULES.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedModule(m.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.6rem 0.8rem',
                    background: selectedModule === m.id ? 'rgba(201, 112, 66, 0.12)' : 'transparent',
                    border: selectedModule === m.id ? '1px solid var(--copper-600)' : '1px solid var(--bg-line)',
                    color: 'var(--ink-200)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    letterSpacing: '0.02em',
                    transition: 'all 160ms',
                  }}
                >
                  <div style={{ color: selectedModule === m.id ? 'var(--copper-300)' : 'var(--ink-100)', fontSize: '0.78rem', fontFamily: 'var(--font-body)', marginBottom: '2px' }}>
                    {m.name}
                  </div>
                  <div style={{ color: 'var(--ink-500)', fontSize: '0.62rem' }}>{m.endpoint}</div>
                </button>
              ))}
            </div>
          </aside>

          {/* CENTER: workspace */}
          <section className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', minHeight: '580px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--bg-line)' }}>
              <div>
                <div className="eyebrow">Collaboration Log · Session #A-0417</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--ink-100)', marginTop: '3px' }}>
                  {ALL_MODULES.find(m => m.id === selectedModule)?.name}
                </div>
              </div>
              <span className="badge badge--ok"><span className="dot"></span>Live</span>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem', paddingRight: '0.5rem', maxHeight: '420px' }}>
              {log.map((e, i) => (
                <LogEntry key={i} entry={e} />
              ))}
            </div>

            <div style={{ marginTop: '1.2rem', paddingTop: '1rem', borderTop: '1px solid var(--bg-line)' }}>
              <label>Add collaboration note</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && post()}
                  placeholder="Logged to the immutable audit ledger..."
                />
                <button className="btn btn--primary" onClick={post} style={{ whiteSpace: 'nowrap' }}>Log →</button>
              </div>
            </div>
          </section>

          {/* RIGHT: participants */}
          <aside className="card" style={{ padding: '1.2rem' }}>
            <div className="eyebrow" style={{ marginBottom: '1rem' }}>Session Participants</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {INITIAL_PARTICIPANTS.map(p => <Participant key={p.id} p={p} />)}
            </div>

            <hr className="hr-thin" style={{ margin: '1.5rem 0' }} />

            <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>Legal Waiver</div>
            <p style={{ fontSize: '0.72rem', color: 'var(--ink-400)' }}>
              This session operates under NCEI Sandbox License 2220-S. Outputs are consultative under the
              Regulatory Safe Harbor flag and require HITL sign-off before export outside the sandbox.
            </p>
          </aside>
        </div>

        {/* Responsive: stack on mobile */}
        <style>{`
          @media (max-width: 1100px) {
            .command-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function ClockCard({ zone, time, note }) {
  return (
    <div className="card" style={{ padding: '1.1rem 1.3rem' }}>
      <div className="eyebrow" style={{ color: 'var(--copper-500)' }}>{zone}</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', color: 'var(--ink-100)', marginTop: '0.3rem', letterSpacing: '0.05em' }}>
        {time || '—'}
      </div>
      <div style={{ fontSize: '0.72rem', color: 'var(--ink-400)', marginTop: '0.2rem' }}>{note}</div>
    </div>
  );
}

function SessionCard() {
  return (
    <div className="card card--copper-bar" style={{ padding: '1.1rem 1.3rem', position: 'relative' }}>
      <div className="eyebrow" style={{ color: 'var(--copper-500)' }}>Session</div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', color: 'var(--ink-100)', marginTop: '0.3rem', letterSpacing: '0.05em' }}>
        #A-0417
      </div>
      <div style={{ fontSize: '0.72rem', color: 'var(--ink-400)', marginTop: '0.2rem' }}>Sandbox license 2220-S · active</div>
      <CedarMark size={50} color="var(--copper-500)" style={{ position: 'absolute', right: '1rem', top: '1rem', opacity: 0.15 }} />
    </div>
  );
}

function Participant({ p }) {
  const sideColor = p.side === 'diaspora' ? 'var(--blue-300)' : p.side === 'local' ? 'var(--copper-300)' : 'var(--status-warn)';
  return (
    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
      <div style={{
        width: '36px', height: '36px',
        borderRadius: '50%',
        background: 'var(--bg-abyss)',
        border: `1px solid ${sideColor}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        color: sideColor,
        fontSize: '0.95rem',
        flexShrink: 0,
      }}>{p.name[0]}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--ink-100)' }}>{p.name}</div>
        <div style={{ fontSize: '0.7rem', color: 'var(--ink-400)' }}>{p.role}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: sideColor, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '2px' }}>
          <span className="dot" style={{ display: 'inline-block', marginRight: '4px', verticalAlign: 'middle' }}></span>{p.location}
        </div>
      </div>
    </div>
  );
}

function LogEntry({ entry }) {
  const tagColor = {
    DEPLOY:  'var(--blue-300)',
    REVIEW:  'var(--copper-300)',
    HITL:    'var(--copper-500)',
    OBSERVE: 'var(--status-warn)',
    FX:      'var(--status-ok)',
    NOTE:    'var(--ink-300)',
  }[entry.tag] || 'var(--ink-300)';

  return (
    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start', padding: '0.7rem 0.9rem', background: 'var(--bg-abyss)', border: '1px solid var(--bg-line)', borderLeft: `2px solid ${tagColor}` }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--ink-500)', letterSpacing: '0.05em', flexShrink: 0, paddingTop: '2px' }}>{entry.t}</div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '3px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-100)' }}>{entry.who}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: tagColor, letterSpacing: '0.1em' }}>{entry.tag}</span>
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--ink-300)' }}>{entry.msg}</div>
      </div>
    </div>
  );
}
