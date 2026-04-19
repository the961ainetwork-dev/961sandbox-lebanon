import React from 'react';
import { Link } from 'react-router-dom';
import { FINANCIAL_MODULES, PROFESSIONAL_MODULES } from '../data/modules.js';
import CedarMark from '../components/CedarMark.jsx';

export default function Home() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section style={{ padding: 'clamp(4rem, 10vh, 7rem) 0 clamp(3rem, 8vh, 5rem)', position: 'relative' }}>
        <div className="container">
          <div className="fade-up kicker">961 · Sovereign Regulatory Sandbox · v2.0</div>

          <h1 className="fade-up fade-up-1" style={{ marginTop: '1.5rem', maxWidth: '22ch' }}>
            A <em style={{ color: 'var(--copper-300)', fontStyle: 'italic' }}>both-sided</em> sandbox for Lebanon's diaspora and its builders at home.
          </h1>

          <p className="fade-up fade-up-2" style={{ marginTop: '1.8rem', fontSize: '1.05rem', maxWidth: '64ch', color: 'var(--ink-200)' }}>
            961Sandbox is the unified portal where global Lebanese technologists deploy code and fresh-dollar capital,
            while local startups and domain experts fine-tune AI for Lebanese legal and civic idiosyncrasies.
            Every workflow runs on the Sovereign L-Cloud under BDL oversight.
          </p>

          <div className="fade-up fade-up-3" style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/command" className="btn btn--primary">Enter Command Center →</Link>
            <Link to="/financial" className="btn">Explore BDL Core</Link>
            <Link to="/governance" className="btn">Governance & Guardrails</Link>
          </div>

          {/* Institutional attribution */}
          <div className="fade-up fade-up-4" style={{ marginTop: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', borderTop: '1px solid var(--bg-line)', paddingTop: '2rem' }}>
            <div>
              <div className="eyebrow">Lead Entity</div>
              <div style={{ marginTop: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>NCEI</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-400)' }}>National Council of Entrepreneurship & Innovation · Reg 2220</div>
            </div>
            <div>
              <div className="eyebrow">Technical Lead</div>
              <div style={{ marginTop: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>ALKHAWARIZMI</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-400)' }}>961AI Network</div>
            </div>
            <div>
              <div className="eyebrow">Regulator</div>
              <div style={{ marginTop: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>Banque du Liban</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-400)' }}>Circulars 1 · 169 · 171 · 172</div>
            </div>
            <div>
              <div className="eyebrow">Environment</div>
              <div style={{ marginTop: '0.4rem', fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>Sovereign L-Cloud</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-400)' }}>Lebanon-based data residency</div>
            </div>
          </div>
        </div>

        {/* Decorative cedar mark — background right */}
        <div style={{ position: 'absolute', right: '-60px', top: '20%', pointerEvents: 'none' }}>
          <CedarMark size={320} color="var(--blue-700)" style={{ opacity: 0.18 }} />
        </div>
      </section>

      {/* ═══════ BOTH-SIDED MODEL ═══════ */}
      <section style={{ padding: '4rem 0', borderTop: '1px solid var(--bg-line)', background: 'linear-gradient(180deg, transparent, rgba(21, 40, 96, 0.08))' }}>
        <div className="container">
          <div className="kicker">Participation Model</div>
          <h2 style={{ marginTop: '1rem', maxWidth: '22ch' }}>Two interfaces. One sovereign ledger.</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
            <article className="card card--blue-bar">
              <div className="badge badge--blue" style={{ marginBottom: '1rem' }}>
                <span className="dot"></span>Diaspora Interface
              </div>
              <h3>Global capital, code, & research</h3>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                Lebanese tech leaders abroad deploy R&D pipelines, inject FX capital with automated Exit-Rights tagging,
                and contribute to the Sovereign LLM via remote attestation. Fresh-dollar inflows pass through the
                Shadow Correspondent Banking API with full repatriation guarantees.
              </p>
              <ul style={{ marginTop: '1.2rem', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
                <li>— Fresh-dollar injection with exit-rights stamp</li>
                <li>— Remote code deploy into sovereign sandbox</li>
                <li>— Collaborative sessions with local counterparts</li>
              </ul>
            </article>

            <article className="card card--copper-bar">
              <div className="badge badge--copper" style={{ marginBottom: '1rem' }}>
                <span className="dot"></span>Local Interface
              </div>
              <h3>Domain experts, tuned for Lebanon</h3>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                Lebanese startups, lawyers, engineers, and educators fine-tune AI agents against the country's
                legal idiosyncrasies and Levantine-Arabic vernacular. HITL sign-off is mandatory for every
                professional output — your signature is the guardrail.
              </p>
              <ul style={{ marginTop: '1.2rem', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
                <li>— Fine-tune sovereign LLM on domestic corpora</li>
                <li>— HITL signature authority for professional outputs</li>
                <li>— Priority compute for public-interest projects</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ═══════ ALPHA PRIORITIES ═══════ */}
      <section style={{ padding: '5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
            <div>
              <div className="kicker">Alpha Release · Priority Endpoints</div>
              <h2 style={{ marginTop: '1rem' }}>The two modules that must ship first.</h2>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-400)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Per Developer Command
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
            <PriorityCard
              module={FINANCIAL_MODULES[0]}
              number="01"
              cta="Test CTS Validator"
              to="/financial#cts"
              tone="copper"
            />
            <PriorityCard
              module={PROFESSIONAL_MODULES[0]}
              number="02"
              cta="Open Legal Agent Hub"
              to="/professional#legal"
              tone="blue"
            />
          </div>
        </div>
      </section>

      {/* ═══════ MODULE GRID OVERVIEW ═══════ */}
      <section style={{ padding: '4rem 0', borderTop: '1px solid var(--bg-line)' }}>
        <div className="container">
          <div className="kicker">System Map</div>
          <h2 style={{ marginTop: '1rem' }}>All modules.</h2>
          <p style={{ marginTop: '1rem', maxWidth: '60ch' }}>
            Every module returns a <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--copper-300)', fontSize: '0.85rem' }}>Regulatory Status</code> header
            in its response envelope. Data never leaves the L-Cloud.
          </p>

          <div style={{ marginTop: '2.5rem' }}>
            <div className="eyebrow" style={{ marginBottom: '1rem', color: 'var(--copper-500)' }}>Financial · BDL Core</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {FINANCIAL_MODULES.map(m => <ModuleTile key={m.id} m={m} tone="copper" />)}
            </div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <div className="eyebrow" style={{ marginBottom: '1rem', color: 'var(--blue-300)' }}>Non-Financial · Professional Engine</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {PROFESSIONAL_MODULES.map(m => <ModuleTile key={m.id} m={m} tone="blue" />)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function PriorityCard({ module, number, cta, to, tone }) {
  const accent = tone === 'copper' ? 'var(--copper-500)' : 'var(--blue-500)';
  return (
    <article className="card" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: accent, lineHeight: 1 }}>{number}</div>
        <span className={`badge badge--${tone}`}><span className="dot"></span>{module.status}</span>
      </div>
      <h3 style={{ marginBottom: '0.6rem' }}>{module.name}</h3>
      <div className="mono" style={{ color: 'var(--ink-400)', marginBottom: '1rem' }}>{module.circular || 'Consultative Safe Harbor'}</div>
      <p style={{ fontSize: '0.88rem' }}>{module.summary}</p>
      <Link to={to} className="btn" style={{ marginTop: '1.5rem' }}>{cta} →</Link>
    </article>
  );
}

function ModuleTile({ m, tone }) {
  return (
    <div className={`card card--${tone}-bar`} style={{ padding: '1.3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.6rem' }}>
        <h4 style={{ fontSize: '1rem', fontFamily: 'var(--font-display)', color: 'var(--ink-100)' }}>{m.name}</h4>
        <span className={`badge badge--${m.priority === 'ALPHA' ? 'copper' : 'blue'}`} style={{ fontSize: '0.6rem' }}>{m.priority}</span>
      </div>
      <div className="mono" style={{ color: 'var(--ink-500)', fontSize: '0.65rem', marginBottom: '0.6rem' }}>
        {m.endpoint}
      </div>
      <p style={{ fontSize: '0.8rem', color: 'var(--ink-300)' }}>{m.summary}</p>
    </div>
  );
}
