import React, { useState } from 'react';
import { PROFESSIONAL_MODULES } from '../data/modules.js';
import { apiCall } from '../lib/api.js';
import RegulatoryStatus from '../components/RegulatoryStatus.jsx';

export default function Alwarraq() {
  const factcheck = PROFESSIONAL_MODULES.find(m => m.id === 'alwarraq-factcheck');
  const deepfake  = PROFESSIONAL_MODULES.find(m => m.id === 'alwarraq-deepfake');

  return (
    <section style={{ padding: '3rem 0 5rem' }}>
      <div className="container">
        <div className="kicker">Alwarraq · National Information Integrity Lab</div>
        <h1 style={{ marginTop: '1rem', maxWidth: '22ch' }}>
          Two endpoints for an <em style={{ color: 'var(--copper-300)' }}>honest</em> information commons.
        </h1>
        <p style={{ marginTop: '1.2rem', maxWidth: '64ch' }}>
          Alwarraq (&laquo;الوراق&raquo; — the paper-keeper) is the integrity layer of 961Sandbox.
          Aligned with Ministry of Information mandates, it benchmarks fact-check algorithms and audits synthetic media.
          Outputs are consultative and include a transparency bundle.
        </p>

        <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <FactCheck module={factcheck} />
          <Deepfake  module={deepfake} />
        </div>

        {/* Transparency note */}
        <article className="card" style={{ padding: '1.8rem', marginTop: '3rem', borderLeft: '2px solid var(--blue-500)' }}>
          <div className="eyebrow" style={{ color: 'var(--blue-300)' }}>Transparency Commitment</div>
          <p style={{ marginTop: '0.8rem', fontSize: '0.92rem' }}>
            Every Alwarraq response ships with a signed transparency bundle: model versions used, confidence distributions,
            source provenance, and a link to the full audit trail. We publish aggregate benchmarks monthly under the
            NCEI open-data license.
          </p>
        </article>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
function FactCheck({ module }) {
  const [claim, setClaim] = useState('Lebanon has fully unified its dual exchange-rate regime as of Q1 2026.');
  const [language, setLanguage] = useState('en');
  const [domain, setDomain] = useState('economic');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/alwarraq/factcheck', { claim, language, domain });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--copper-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>Claim to Verify</label>
          <textarea rows="3" value={claim} onChange={(e) => setClaim(e.target.value)} style={{ resize: 'vertical', lineHeight: 1.6 }} />
        </div>
        <div>
          <label>Language</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="ar-lev">Arabic · Levantine</option>
            <option value="ar-msa">Arabic · MSA</option>
            <option value="fr">Français</option>
          </select>
        </div>
        <div>
          <label>Domain</label>
          <select value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option value="economic">Economic / Financial</option>
            <option value="political">Political</option>
            <option value="health">Health / Medical</option>
            <option value="science">Science / Tech</option>
            <option value="social">Social</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Triangulating…' : 'Run Fact-Check →'}
        </button>
        <span className="badge badge--copper">Ministry Aligned</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
function Deepfake({ module }) {
  const [mediaType, setMediaType] = useState('video');
  const [source, setSource] = useState('public-broadcast');
  const [mediaRef, setMediaRef] = useState('evidence-bundle-2026-0417-v2.mp4');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/alwarraq/deepfake', { mediaType, source, mediaRef });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--blue-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-abyss)', border: '1px solid var(--bg-line)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-300)' }}>
        <div style={{ color: 'var(--ink-500)', marginBottom: '0.4rem', fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Processing Endpoint</div>
        This demo accepts a <strong style={{ color: 'var(--blue-300)' }}>media reference</strong> (object key). In production, upload is chunked to the L-Cloud object store and a signed reference is returned.
      </div>

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Media Type</label>
          <select value={mediaType} onChange={(e) => setMediaType(e.target.value)}>
            <option value="video">Video</option>
            <option value="audio">Audio</option>
            <option value="image">Image</option>
          </select>
        </div>
        <div>
          <label>Source Channel</label>
          <select value={source} onChange={(e) => setSource(e.target.value)}>
            <option value="public-broadcast">Public Broadcast</option>
            <option value="social-media">Social Media</option>
            <option value="messaging">Messaging (WhatsApp/TG)</option>
            <option value="archival">Archival</option>
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>Media Reference (L-Cloud Object Key)</label>
          <input value={mediaRef} onChange={(e) => setMediaRef(e.target.value)} />
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Auditing…' : 'Run Integrity Audit →'}
        </button>
        <span className="badge badge--blue">Chain-of-Custody</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

function ModuleHeader({ module }) {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div>
          <div className="mono" style={{ color: 'var(--copper-500)' }}>{module.endpoint}</div>
          <h2 style={{ marginTop: '0.6rem', fontSize: '1.7rem' }}>{module.name}</h2>
        </div>
      </div>
      <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>{module.summary}</p>
    </>
  );
}

function ResultPanel({ result }) {
  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div className="eyebrow" style={{ marginBottom: '0.6rem' }}>API Response</div>
      <pre style={{
        background: 'var(--bg-abyss)',
        border: '1px solid var(--bg-line)',
        padding: '1rem 1.2rem',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        color: 'var(--ink-200)',
        overflowX: 'auto',
        whiteSpace: 'pre-wrap',
        lineHeight: 1.6,
      }}>
        {JSON.stringify(result.data, null, 2)}
      </pre>
      <RegulatoryStatus regulatory={result.regulatory} />
    </div>
  );
}
