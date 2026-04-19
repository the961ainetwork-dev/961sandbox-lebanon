// ─────────────────────────────────────────────────────────────
// Immutable Audit Trail (read endpoint)
// Endpoint: GET /api/audit/trail
// Returns recent entries for BDL / NCEI oversight
// ─────────────────────────────────────────────────────────────

import { ok, preflight, sha256 } from './_lib.js';

// In production this reads from the tamper-evident ledger service.
// Here we fabricate a realistic recent window.
function makeEntry(i) {
  const now = Date.now();
  const samples = [
    { module: 'CTS Validator',         action: 'SLIP_VALIDATED',       actor: 'system.cts'        },
    { module: 'Fresh Dollar Hub',      action: 'EXIT_RIGHTS_STAMPED',  actor: 'R. Haddad (MTL)'   },
    { module: 'e-KYC Sentinel',        action: 'ZKP_ATTESTED',         actor: 'system.ekyc'       },
    { module: 'Legal Agent Hub',       action: 'DRAFT_EMITTED',        actor: 'N. Khoury · cnsl'  },
    { module: 'A/E Node',              action: 'CODE_CHECK_PASSED',    actor: 'K. Saad · eng'     },
    { module: 'Smart Contracts',       action: 'CONTRACT_DEPLOYED',    actor: 'system.scontract'  },
    { module: 'Alwarraq Fact-Check',   action: 'CLAIM_ASSESSED',       actor: 'system.alwarraq'   },
    { module: 'Alwarraq Deepfake',     action: 'INTEGRITY_AUDITED',    actor: 'system.alwarraq'   },
    { module: 'Certification',         action: 'CREDENTIAL_VERIFIED',  actor: 'system.cert'       },
    { module: 'Student Tier',          action: 'COMPUTE_GRANTED',      actor: 'AUB · CSE'         },
  ];
  const s = samples[i % samples.length];
  const ts = new Date(now - i * 7 * 60 * 1000).toISOString();
  const id = `LDG-2026-${(99712 - i).toString().padStart(5, '0')}`;
  return {
    id,
    timestamp: ts,
    module: s.module,
    action: s.action,
    actor: s.actor,
    hash: sha256(`${id}|${s.module}|${s.action}|${i}`),
    prevHash: sha256(`LDG-2026-${(99711 - i).toString().padStart(5, '0')}|prev`),
  };
}

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight();

  const entries = Array.from({ length: 12 }, (_, i) => makeEntry(i));

  return ok({
    ok: true,
    ledger: 'NCEI-961-IMMUTABLE-LEDGER-v1',
    cloud: 'LB-SOVEREIGN-L-CLOUD',
    tamperEvidence: 'Hash-linked entries · Merkle-root anchored hourly to BDL oversight endpoint',
    count: entries.length,
    entries,
    query: {
      note: 'In production, supports filters: ?module=, ?actor=, ?from=, ?to=, ?flag=HITL',
    },
  });
};
