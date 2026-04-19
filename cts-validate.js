// ─────────────────────────────────────────────────────────────
// Legal & Judicial Agent Hub
// Endpoint: POST /api/legal/draft
// Regulatory Safe Harbor · HITL mandatory
// ─────────────────────────────────────────────────────────────

import { ok, bad, preflight, parseBody, sha256, ledgerId, nowISO, hitlSignature } from './_lib.js';

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight();
  if (event.httpMethod !== 'POST')   return bad('POST required');

  const sig = hitlSignature(event);
  if (!sig) {
    return {
      statusCode: 428, // Precondition Required
      headers: {
        'Content-Type':        'application/json',
        'X-Regulatory-Status': 'SANDBOX-ALPHA; BDL-OVERSIGHT=ACTIVE; NCEI-REG=2220; HITL-MISSING',
        'X-Data-Residency':    'LB-SOVEREIGN-L-CLOUD; CIRCULAR-171-COMPLIANT',
        'X-HITL-Required':     'true',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({ ok: false, error: 'HITL signature missing — licensed counsel must sign off' }, null, 2),
    };
  }

  const { task, instruction, jurisdiction } = parseBody(event);
  if (!task || !instruction) return bad('Required: task, instruction');

  const entryId = ledgerId('LEGAL');
  const outputId = 'AO-' + entryId.replace('LDG-', '');

  // Draft preview shaping — this is a sandbox stub; in production this
  // routes to the sovereign LLM with jurisdiction-scoped retrieval.
  const previews = {
    'contract-draft': [
      'ARTICLE 1 · DEFINITIONS',
      '  "Services" shall mean the scope described in Annex A.',
      '  "Fresh USD" shall mean funds classified as post-2019 inflows under BDL Circular 169.',
      '',
      'ARTICLE 2 · TERM & CONSIDERATION',
      '  The engagement is effective for six (6) months, renewable by written addendum.',
      '  Compensation is paid in Fresh USD via the 961Sandbox escrow module.',
      '',
      'ARTICLE 3 · FORCE MAJEURE (LB-TUNED)',
      '  Includes, without limitation, banking-sector disruption, sovereign FX re-pegging, and',
      '  currency-conversion holidays declared by BDL.',
      '',
      'ARTICLE 4 · HITL CLAUSE',
      '  Any deliverable produced with AI assistance must bear a licensed-counsel signature',
      '  before becoming enforceable. (NCEI Sandbox License 2220-S · HITL-v1.2)',
    ].join('\n'),
    'case-research': [
      'PRELIMINARY RESEARCH NOTE',
      '  Jurisdiction: ' + (jurisdiction || 'LB-Civil'),
      '  — Primary authorities identified: 3',
      '  — Secondary commentaries: 7',
      '  — Conflicting holdings flagged for human review: 1',
      '',
      'All citations grounded in Lebanese primary sources. Consultative only.',
    ].join('\n'),
    'clause-review': 'Clause-by-clause annotation pending — see attached audit bundle.',
    'regulatory-memo': 'Memo body: regulatory exposure synthesis produced · see bundle for citations.',
  };

  const draftPreview = previews[task] || 'Task type recognized; output bundle available in L-Cloud object store.';

  return ok({
    ok: true,
    outputId,
    task,
    jurisdiction: jurisdiction || 'LB-Civil',
    draftPreview,
    metadata: {
      safeHarbor: 'CONSULTATIVE_ONLY',
      disclaimer: 'Output is not legal advice. Enforceability requires licensed-counsel HITL sign-off.',
      model: 'sovereign-lb-legal-v0.3',
      groundedOnLebaneseSources: true,
    },
    hitl: {
      required: true,
      signatureReceived: true,
      signatureHash: sha256(sig),
      role: 'Licensed Counsel',
      signedAt: nowISO(),
    },
    audit: {
      entryId,
      cloud: 'LB-SOVEREIGN-L-CLOUD',
      bundleRef: `obj://legal/${entryId}/bundle.sig`,
    },
  }, { 'X-HITL-Required': 'true' });
};
