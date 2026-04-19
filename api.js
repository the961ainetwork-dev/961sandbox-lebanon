import React, { useState } from 'react';
import { FINANCIAL_MODULES } from '../data/modules.js';
import { apiCall } from '../lib/api.js';
import RegulatoryStatus from '../components/RegulatoryStatus.jsx';

export default function Financial() {
  return (
    <section style={{ padding: '3rem 0 5rem' }}>
      <div className="container">
        <div className="kicker">Financial Component · BDL Core</div>
        <h1 style={{ marginTop: '1rem', maxWidth: '24ch' }}>
          Three gateways for 2026 BDL circular compliance.
        </h1>
        <p style={{ marginTop: '1.2rem', maxWidth: '64ch' }}>
          Each endpoint returns a regulatory envelope header confirming BDL oversight, L-Cloud residency,
          and — where relevant — a HITL requirement. Alpha release prioritizes the CTS Validator.
        </p>

        <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div id="cts">   <CTSValidator module={FINANCIAL_MODULES[0]} /> </div>
          <div id="fresh"> <FreshDollar  module={FINANCIAL_MODULES[1]} /> </div>
          <div id="ekyc">  <EKYC         module={FINANCIAL_MODULES[2]} /> </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// CTS Compliance Gateway — Circular 172
// ─────────────────────────────────────────────────────────────
function CTSValidator({ module }) {
  const [slipId,   setSlipId]   = useState('CTS-2026-0417-00842');
  const [amount,   setAmount]   = useState('12500.00');
  const [currency, setCurrency] = useState('USD-FRESH');
  const [branch,   setBranch]   = useState('BEY-HAMRA-03');
  const [ledger,   setLedger]   = useState('LDG-2026-7731');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/cts/validate', { slipId, amount: parseFloat(amount), currency, branch, ledgerRef: ledger });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--copper-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} priority="01 · ALPHA PRIORITY" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        <div>
          <label>CTS Slip ID</label>
          <input value={slipId} onChange={(e) => setSlipId(e.target.value)} />
        </div>
        <div>
          <label>Amount</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label>Currency / Class</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option>USD-FRESH</option>
            <option>USD-LEGACY</option>
            <option>LBP</option>
            <option>EUR-FRESH</option>
          </select>
        </div>
        <div>
          <label>Branch Code</label>
          <input value={branch} onChange={(e) => setBranch(e.target.value)} />
        </div>
        <div>
          <label>Ledger Reference</label>
          <input value={ledger} onChange={(e) => setLedger(e.target.value)} />
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Validating…' : 'Run CTS Validation →'}
        </button>
        <span className="badge badge--copper">Circular 172</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Fresh Dollar Interoperability Hub — Circulars 1 & 169
// ─────────────────────────────────────────────────────────────
function FreshDollar({ module }) {
  const [sender,       setSender]       = useState('Diaspora · R.Haddad (MTL)');
  const [amount,       setAmount]       = useState('25000');
  const [beneficiary,  setBeneficiary]  = useState('Beirut Fintech SAL');
  const [corr,         setCorr]         = useState('BNY-MELLON-NY');
  const [purpose,      setPurpose]      = useState('R&D capital injection');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/fresh-dollar/tag', { sender, amount: parseFloat(amount), beneficiary, correspondent: corr, purpose });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--blue-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        <div>
          <label>Sender (Diaspora)</label>
          <input value={sender} onChange={(e) => setSender(e.target.value)} />
        </div>
        <div>
          <label>Amount (USD Fresh)</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label>Domestic Beneficiary</label>
          <input value={beneficiary} onChange={(e) => setBeneficiary(e.target.value)} />
        </div>
        <div>
          <label>Correspondent Bank</label>
          <input value={corr} onChange={(e) => setCorr(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>Declared Purpose</label>
          <input value={purpose} onChange={(e) => setPurpose(e.target.value)} />
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Tagging…' : 'Stamp Exit-Rights →'}
        </button>
        <span className="badge badge--blue">Circulars 1 & 169</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// e-KYC & Sanctions Sentinel — ZKP
// ─────────────────────────────────────────────────────────────
function EKYC({ module }) {
  const [commitment, setCommitment] = useState('0x7f3a9c2...e8b1');
  const [nationality, setNationality] = useState('LB');
  const [dobYear, setDobYear] = useState('1990');
  const [purpose, setPurpose] = useState('Sandbox onboarding');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const genCommitment = () => {
    const hex = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    setCommitment('0x' + hex);
  };

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/ekyc/verify', { commitment, nationality, dobYear: parseInt(dobYear, 10), purpose });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--copper-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg-abyss)', border: '1px solid var(--bg-line)', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-300)' }}>
        <div style={{ color: 'var(--ink-500)', marginBottom: '0.4rem', fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>ZKP Protocol</div>
        Submit only a <strong style={{ color: 'var(--copper-300)' }}>commitment hash</strong>. Plaintext PII never touches the L-Cloud.
        Attributes are range-attested (e.g., "age &gt; 18", "nationality ∈ allowed").
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>ZKP Identity Commitment</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input value={commitment} onChange={(e) => setCommitment(e.target.value)} />
            <button className="btn" onClick={genCommitment} style={{ whiteSpace: 'nowrap' }}>Generate</button>
          </div>
        </div>
        <div>
          <label>Nationality</label>
          <select value={nationality} onChange={(e) => setNationality(e.target.value)}>
            <option value="LB">LB · Lebanon</option>
            <option value="CA">CA · Canada (Diaspora)</option>
            <option value="FR">FR · France (Diaspora)</option>
            <option value="US">US · USA (Diaspora)</option>
            <option value="AU">AU · Australia (Diaspora)</option>
            <option value="BR">BR · Brazil (Diaspora)</option>
          </select>
        </div>
        <div>
          <label>DoB Year (range-attested)</label>
          <input type="number" value={dobYear} onChange={(e) => setDobYear(e.target.value)} />
        </div>
        <div>
          <label>Purpose of Verification</label>
          <input value={purpose} onChange={(e) => setPurpose(e.target.value)} />
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Verifying…' : 'Submit ZKP & Screen →'}
        </button>
        <span className="badge badge--copper">FATF / BDL</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Shared components
// ─────────────────────────────────────────────────────────────
function ModuleHeader({ module, priority }) {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div>
          <div className="mono" style={{ color: 'var(--copper-500)' }}>{module.endpoint}</div>
          <h2 style={{ marginTop: '0.6rem', fontSize: '1.7rem' }}>{module.name}</h2>
          <div style={{ marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-400)', letterSpacing: '0.08em' }}>
            {module.circular}
          </div>
        </div>
        {priority && <span className="badge badge--copper">{priority}</span>}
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
