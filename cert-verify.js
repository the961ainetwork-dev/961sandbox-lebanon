// ═══════════════════════════════════════════════════════════════
// Shared utilities for all 961Sandbox Netlify Functions
// ═══════════════════════════════════════════════════════════════
//
// NOTE ON L-CLOUD: In the production deployment these functions would
// be hosted inside the Lebanese Sovereign L-Cloud region, not on
// Netlify's edge. This Netlify build is the portal + API specification;
// the `X-Data-Residency` header advertises the intended residency so
// any downstream consumer is aware of the sovereign requirement.

import { randomBytes, createHash } from 'crypto';

export const REGULATORY_HEADERS = {
  'Content-Type':        'application/json',
  'X-Regulatory-Status': 'SANDBOX-ALPHA; BDL-OVERSIGHT=ACTIVE; NCEI-REG=2220',
  'X-Data-Residency':    'LB-SOVEREIGN-L-CLOUD; CIRCULAR-171-COMPLIANT',
  'X-HITL-Required':     'false',
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-HITL-Signature',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

export function ok(body, extraHeaders = {}) {
  return {
    statusCode: 200,
    headers: { ...REGULATORY_HEADERS, ...extraHeaders },
    body: JSON.stringify(body, null, 2),
  };
}

export function bad(message, extraHeaders = {}) {
  return {
    statusCode: 400,
    headers: { ...REGULATORY_HEADERS, ...extraHeaders },
    body: JSON.stringify({ ok: false, error: message }, null, 2),
  };
}

export function preflight() {
  return { statusCode: 204, headers: REGULATORY_HEADERS, body: '' };
}

export function parseBody(event) {
  if (!event.body) return {};
  try { return JSON.parse(event.body); } catch { return {}; }
}

// Hash helper — used for audit entries, zkp commitments, etc.
export function sha256(s) {
  return '0x' + createHash('sha256').update(String(s)).digest('hex');
}

export function hex(bytes = 8) {
  return '0x' + randomBytes(bytes).toString('hex');
}

// Fabricate a plausible ledger entry id (would come from L-Cloud ledger in prod)
export function ledgerId(prefix = 'LDG') {
  const d = new Date();
  const y = d.getUTCFullYear();
  const seq = Math.floor(Math.random() * 99999).toString().padStart(5, '0');
  return `${prefix}-${y}-${seq}`;
}

export function nowISO() { return new Date().toISOString(); }

// HITL signature extractor
export function hitlSignature(event) {
  const h = event.headers?.['x-hitl-signature'] || event.headers?.['X-HITL-Signature'];
  return h && h !== 'pending' ? h : null;
}
