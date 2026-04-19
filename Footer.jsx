import React, { useState, useEffect } from 'react';
import { apiCall } from '../lib/api.js';

const GUARDRAILS = [
  {
    id: 'residency',
    title: 'Data Residency · Circular 171',
    body: 'All persistence layers are physically located in the Lebanese Sovereign L-Cloud. Cross-border replication is blocked at the network layer and audited continuously. No user record can leave the territory without a signed derogation.',
    tag: 'Infrastructure',
    tone: 'copper',
  },
  {
    id: 'llm',
    title: 'Sovereign LLM Access',
    body: 'Localized models trained on Levantine Arabic corpora and Lebanese legal archives. Prompt and completion metadata remain in the L-Cloud; we expose API hooks for fine-tuning but never the raw training set.',
    tag: 'Models',
    tone: 'blue',
  },
  {
    id: 'hitl',
    title: 'HITL Override · Standardized Signatures',
    body: 'Every professional AI output requires a Human-in-the-Loop digital signature. Legal work must be co-signed by licensed counsel; engineering by a licensed engineer; medical by a licensed practitioner. The signature is captured with a timestamp, source IP, and commitment hash.',
    tag: 'People',
    tone: 'copper',
  },
  {
    id: 'audit',
    title: 'Immutable Audit Trail',
    body: 'Every agentic action is appended to a tamper-evident ledger (hash-linked entries) with BDL / NCEI read access. The ledger is queryable by session, module, HITL-signatory, and regulatory flag.',
    tag: 'Ledger',
    tone: 'blue',
  },
  {
    id: 'zkp',
    title: 'Privacy-by-Design · ZKP-first',
    body: 'Identity is attested via Zero-Knowledge Proofs. Plaintext PII never touches the L-Cloud database tier. Range-proofs handle eligibility checks; sanctions screening operates on encrypted commitments.',
    tag: 'Privacy',
    tone: 'copper',
  },
  {
    id: 'safeharbor',
    title: 'Regulatory Safe Harbor (Consultative)',
    body: 'AI outputs carry a Safe Harbor metadata flag indicating their consultative, non-binding nature. Users cannot export outputs past the sandbox without a HITL signature collapsing the flag into a responsible party.',
    tag: 'Policy',
    tone: 'blue',
  },
];

export default function Governance() {
  return (
    <section style={{ padding: '3rem 0 5rem' }}>
      <div className="container">
        <div className="kicker">Infrastructure & Ethical Guardrails</div>
        <h1 style={{ marginTop: '1rem', maxWidth: '22ch' }}>
          The rules the sandbox lives under.
        </h1>
        <p style={{ marginTop: '1.2rem', maxWidth: '64ch' }}>
          961Sandbox v2.0 is governed by a six-point guardrail stack. Every endpoint is designed to surface these
          guarantees in its response envelope, and every session is subject to NCEI and BDL oversight.
        </p>

        {/* Guardrail grid */}
        <div id="guardrails" style={{ marginTop: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.2rem' }}>
          {GUARDRAILS.map(g => (
            <article key={g.id} id={g.id} className={`card card--${g.tone}-bar`} style={{ padding: '1.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.6rem', marginBottom: '0.8rem' }}>
                <h3 style={{ fontSize: '1.15rem' }}>{g.title}</h3>
                <span className={`badge badge--${g.tone}`}>{g.tag}</span>
              </div>
              <p style={{ fontSize: '0.88rem' }}>{g.body}</p>
            </article>
          ))}
        </div>

        <hr className="hr-thin" />

        {/* Audit ledger live view */}
        <div id="audit">
          <AuditLedger />
        </div>

        <hr className="hr-thin" />

        {/* HITL protocol */}
        <div id="hitl" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          <div>
            <div className="kicker">HITL Protocol</div>
            <h2 style={{ marginTop: '1rem' }}>Signature, then export.</h2>
            <p style={{ marginTop: '1rem', fontSize: '0.95rem' }}>
              The HITL override is the single most important constraint in the system. An agent's output has no
              legal weight until a licensed professional signs it. The signature is cryptographic and the chain of custody
              from agent → signatory → export is recorded on the immutable audit ledger.
            </p>
          </div>

          <div className="card" style={{ padding: '1.8rem' }}>
            <div className="eyebrow" style={{ marginBottom: '1rem' }}>Signature envelope</div>
            <pre style={{
              background: 'var(--bg-abyss)',
              border: '1px solid var(--bg-line)',
              padding: '1rem 1.2rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--ink-200)',
              overflowX: 'auto',
              lineHeight: 1.6,
            }}>
{`{
  "agent_output_id": "AO-2026-0417-4821",
  "signatory": {
    "role": "Licensed Counsel",
    "name_hash": "0x9c4a…e8b1",
    "bar_id": "LBA-14077"
  },
  "hitl": {
    "signed_at": "2026-04-19T11:42:07Z",
    "source_ip": "93.88.x.x",
    "commitment": "0x7f…31",
    "version": "HITL-v1.2"
  },
  "audit_ref": "LDG-2026-77312-LEGAL"
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Live audit ledger viewer
// ─────────────────────────────────────────────────────────────
function AuditLedger() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [regulatory, setRegulatory] = useState(null);

  const load = async () => {
    setLoading(true);
    const r = await apiCall('/audit/trail', {}, 'GET');
    setEntries(r.data?.entries || []);
    setRegulatory(r.regulatory);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <div className="kicker">Immutable Audit Trail</div>
          <h2 style={{ marginTop: '1rem' }}>Recent ledger entries.</h2>
        </div>
        <button className="btn" onClick={load} disabled={loading}>
          {loading ? 'Fetching…' : 'Refresh ↻'}
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ background: 'var(--bg-abyss)', borderBottom: '1px solid var(--bg-line)' }}>
              <Th>Entry</Th>
              <Th>Module</Th>
              <Th>Action</Th>
              <Th>Actor</Th>
              <Th>Hash</Th>
            </tr>
          </thead>
          <tbody>
            {entries.length === 0 && (
              <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--ink-500)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                {loading ? 'Loading…' : 'No entries — L-Cloud may be unreachable (try Refresh).'}
              </td></tr>
            )}
            {entries.map((e, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--bg-line)' }}>
                <Td mono>{e.id}</Td>
                <Td>{e.module}</Td>
                <Td>{e.action}</Td>
                <Td>{e.actor}</Td>
                <Td mono copper>{e.hash?.slice(0, 14)}…</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {regulatory && (
        <div style={{ marginTop: '1rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--ink-500)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Ledger response · {regulatory.status}
          </div>
        </div>
      )}
    </div>
  );
}

function Th({ children }) {
  return (
    <th style={{ padding: '0.8rem 1rem', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-400)', fontWeight: 500 }}>
      {children}
    </th>
  );
}
function Td({ children, mono, copper }) {
  return (
    <td style={{
      padding: '0.8rem 1rem',
      fontFamily: mono ? 'var(--font-mono)' : 'var(--font-body)',
      fontSize: mono ? '0.72rem' : '0.82rem',
      color: copper ? 'var(--copper-300)' : 'var(--ink-200)',
    }}>
      {children}
    </td>
  );
}
