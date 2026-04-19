import React, { useState } from 'react';
import { PROFESSIONAL_MODULES } from '../data/modules.js';
import { apiCall } from '../lib/api.js';
import RegulatoryStatus from '../components/RegulatoryStatus.jsx';
import HITLSignature from '../components/HITLSignature.jsx';

export default function Professional() {
  return (
    <section style={{ padding: '3rem 0 5rem' }}>
      <div className="container">
        <div className="kicker">Non-Financial · Professional Engine</div>
        <h1 style={{ marginTop: '1rem', maxWidth: '24ch' }}>
          A multi-sectoral marketplace of <em style={{ color: 'var(--copper-300)' }}>digital employees</em>.
        </h1>
        <p style={{ marginTop: '1.2rem', maxWidth: '64ch' }}>
          Every agent operates under the Regulatory Safe Harbor flag for consultative work.
          Output leaving the sandbox requires a Human-in-the-Loop signature, written to the immutable audit ledger.
        </p>

        <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <div id="legal">       <LegalAgent        module={PROFESSIONAL_MODULES[0]} /> </div>
          <div id="aec">         <AECAgent          module={PROFESSIONAL_MODULES[1]} /> </div>
          <div id="contracts">   <SmartContract     module={PROFESSIONAL_MODULES[2]} /> </div>
          <div id="masterclass"> <Certification     module={PROFESSIONAL_MODULES[6]} /> </div>
          <div id="student">     <StudentTier       module={PROFESSIONAL_MODULES[7]} /> </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Legal / Judicial Agent Hub — ALPHA PRIORITY
// ─────────────────────────────────────────────────────────────
function LegalAgent({ module }) {
  const [task,       setTask]       = useState('contract-draft');
  const [instruction, setInstruction] = useState('Draft a 6-month services agreement between a Beirut SAL and a Montreal-based diaspora developer for fresh-dollar settlement. Include force majeure tuned to LB context and a HITL sign-off clause.');
  const [jurisdiction, setJurisdiction] = useState('LB-Civil');
  const [hitl, setHitl] = useState({ name: '', agree: false });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const canSubmit = hitl.name.trim() && hitl.agree;

  const submit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    const r = await apiCall('/legal/draft', {
      task, instruction, jurisdiction,
      _hitl_signature: `${hitl.name}::${Date.now()}`,
    });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--copper-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} priority="02 · ALPHA PRIORITY" />

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Task Type</label>
          <select value={task} onChange={(e) => setTask(e.target.value)}>
            <option value="contract-draft">Contract Drafting</option>
            <option value="case-research">Case-Law Research</option>
            <option value="clause-review">Clause Review</option>
            <option value="regulatory-memo">Regulatory Memo</option>
          </select>
        </div>
        <div>
          <label>Jurisdictional Basis</label>
          <select value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}>
            <option value="LB-Civil">LB · Civil Code</option>
            <option value="LB-Commercial">LB · Commercial Code</option>
            <option value="LB-Labor">LB · Labor Code</option>
            <option value="LB-BDL">LB · BDL Regulatory</option>
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>Instruction to Agent</label>
          <textarea rows="5" value={instruction} onChange={(e) => setInstruction(e.target.value)} style={{ resize: 'vertical', lineHeight: 1.6 }} />
        </div>
      </div>

      <HITLSignature value={hitl} onChange={setHitl} role="Licensed Counsel" />

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading || !canSubmit}>
          {loading ? 'Drafting…' : 'Run Legal Agent →'}
        </button>
        <span className="badge badge--copper">Regulatory Safe Harbor</span>
        {!canSubmit && <span style={{ fontSize: '0.75rem', color: 'var(--ink-400)', fontFamily: 'var(--font-mono)' }}>HITL signature required</span>}
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Architectural / Engineering Node
// ─────────────────────────────────────────────────────────────
function AECAgent({ module }) {
  const [projectType, setProjectType] = useState('residential-mid');
  const [seismic,     setSeismic]     = useState('Z3');
  const [story,       setStory]       = useState('6');
  const [notes,       setNotes]       = useState('Reinforced concrete frame, coastal Beirut site (soil class C). Validate against national safety codes.');
  const [hitl, setHitl] = useState({ name: '', agree: false });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const canSubmit = hitl.name.trim() && hitl.agree;

  const submit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    const r = await apiCall('/aec/validate', {
      projectType, seismicZone: seismic, stories: parseInt(story, 10), notes,
      _hitl_signature: `${hitl.name}::${Date.now()}`,
    });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--blue-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Project Type</label>
          <select value={projectType} onChange={(e) => setProjectType(e.target.value)}>
            <option value="residential-mid">Residential · Mid-Rise</option>
            <option value="residential-high">Residential · High-Rise</option>
            <option value="commercial">Commercial</option>
            <option value="civic">Civic / Public</option>
            <option value="industrial">Industrial</option>
          </select>
        </div>
        <div>
          <label>Seismic Zone</label>
          <select value={seismic} onChange={(e) => setSeismic(e.target.value)}>
            <option value="Z2A">Z2A · Low</option>
            <option value="Z2B">Z2B · Moderate</option>
            <option value="Z3">Z3 · High (coastal)</option>
            <option value="Z4">Z4 · Very High</option>
          </select>
        </div>
        <div>
          <label>Stories</label>
          <input type="number" value={story} onChange={(e) => setStory(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>Design Notes</label>
          <textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} style={{ resize: 'vertical' }} />
        </div>
      </div>

      <HITLSignature value={hitl} onChange={setHitl} role="Licensed Engineer" />

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading || !canSubmit}>
          {loading ? 'Validating…' : 'Run Safety-Code Validator →'}
        </button>
        <span className="badge badge--blue">National Safety Codes</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Smart-Contracting Hub
// ─────────────────────────────────────────────────────────────
function SmartContract({ module }) {
  const [template,    setTemplate]    = useState('gig-services');
  const [parties,     setParties]     = useState('PartyA: Dev (MTL) / PartyB: Startup (BEY)');
  const [value,       setValue]       = useState('8500');
  const [governingLaw, setGoverningLaw] = useState('LB');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/contracts/deploy', {
      template, parties, value: parseFloat(value), governingLaw,
    });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card card--blue-bar" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Template</label>
          <select value={template} onChange={(e) => setTemplate(e.target.value)}>
            <option value="gig-services">Gig Services Agreement</option>
            <option value="milestone-escrow">Milestone Escrow</option>
            <option value="nda-bilingual">NDA · EN/AR Bilingual</option>
            <option value="equity-safe">Diaspora SAFE (Simple Agreement)</option>
          </select>
        </div>
        <div>
          <label>Parties</label>
          <input value={parties} onChange={(e) => setParties(e.target.value)} />
        </div>
        <div>
          <label>Value (USD Fresh)</label>
          <input type="number" value={value} onChange={(e) => setValue(e.target.value)} />
        </div>
        <div>
          <label>Governing Law</label>
          <select value={governingLaw} onChange={(e) => setGoverningLaw(e.target.value)}>
            <option value="LB">Lebanese Law (default)</option>
            <option value="LB-Arb">LB · Arbitration fallback</option>
            <option value="QC">Quebec · Diaspora-side</option>
            <option value="NY">New York · Diaspora-side</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Compiling…' : 'Deploy Smart Contract →'}
        </button>
        <span className="badge badge--blue">Escrow Enabled</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Certification / Masterclass Node
// ─────────────────────────────────────────────────────────────
function Certification({ module }) {
  const [credHash, setCredHash] = useState('');
  const [trainerId, setTrainerId] = useState('MT-2026-0041');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const genHash = () => {
    const hex = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    setCredHash('0x' + hex);
  };

  const submit = async () => {
    if (!credHash) genHash();
    setLoading(true);
    const r = await apiCall('/cert/verify', { credentialHash: credHash || '0xSEEDED', trainerId });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Master Trainer ID</label>
          <input value={trainerId} onChange={(e) => setTrainerId(e.target.value)} />
        </div>
        <div>
          <label>Credential Hash</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <input value={credHash} placeholder="0x…" onChange={(e) => setCredHash(e.target.value)} />
            <button className="btn" onClick={genHash} style={{ whiteSpace: 'nowrap' }}>Generate</button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Verifying…' : 'Verify Credential →'}
        </button>
        <span className="badge">AI Tools Immersion</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
// Student Tier
// ─────────────────────────────────────────────────────────────
function StudentTier({ module }) {
  const [useCase, setUseCase] = useState('traffic-optimization');
  const [description, setDescription] = useState('Real-time traffic re-routing for Beirut using public camera feeds and OSM — civic use, output open-sourced.');
  const [affiliation, setAffiliation] = useState('AUB · CSE');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const r = await apiCall('/student/submit', { useCase, description, affiliation });
    setResult(r);
    setLoading(false);
  };

  return (
    <article className="card" style={{ padding: '2rem' }}>
      <ModuleHeader module={module} />

      <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div>
          <label>Use-Case Category</label>
          <select value={useCase} onChange={(e) => setUseCase(e.target.value)}>
            <option value="waste-routing">Waste Routing</option>
            <option value="traffic-optimization">Traffic Optimization</option>
            <option value="civic-data">Civic Open-Data</option>
            <option value="accessibility">Accessibility Tools</option>
            <option value="education">Public Education</option>
          </select>
        </div>
        <div>
          <label>Affiliation</label>
          <input value={affiliation} onChange={(e) => setAffiliation(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label>Project Description</label>
          <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} style={{ resize: 'vertical' }} />
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
        <button className="btn btn--primary" onClick={submit} disabled={loading}>
          {loading ? 'Submitting…' : 'Request Free Compute →'}
        </button>
        <span className="badge">Public Interest</span>
      </div>

      {result && <ResultPanel result={result} />}
    </article>
  );
}

// ─────────────────────────────────────────────────────────────
function ModuleHeader({ module, priority }) {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.8rem' }}>
        <div>
          <div className="mono" style={{ color: 'var(--copper-500)' }}>{module.endpoint}</div>
          <h2 style={{ marginTop: '0.6rem', fontSize: '1.7rem' }}>{module.name}</h2>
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
