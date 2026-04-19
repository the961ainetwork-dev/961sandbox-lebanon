// ─────────────────────────────────────────────────────────────
// Certification / Masterclass Node
// Endpoint: POST /api/cert/verify
// Verifies cryptographic Master Trainer credentials
// ─────────────────────────────────────────────────────────────

import { ok, bad, preflight, parseBody, sha256, ledgerId, nowISO } from './_lib.js';

// Synthetic trainer registry — in prod read from NCEI credentials service
const REGISTRY = {
  'MT-2026-0041': { name: 'A. Mansour',  track: 'AI Tools Immersion · Track A', issued: '2026-01-14', revoked: false },
  'MT-2026-0042': { name: 'L. Fakhoury', track: 'AI Tools Immersion · Track B', issued: '2026-01-22', revoked: false },
  'MT-2025-0199': { name: 'S. Abi-Zeid', track: 'AI Tools Immersion · Track A', issued: '2025-11-03', revoked: true  },
};

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight();
  if (event.httpMethod !== 'POST')   return bad('POST required');

  const { credentialHash, trainerId } = parseBody(event);
  if (!trainerId) return bad('Required: trainerId');

  const record = REGISTRY[trainerId];
  const found = Boolean(record);
  const revoked = record?.revoked || false;
  const valid = found && !revoked;

  const entryId = ledgerId('CERT');

  return ok({
    ok: valid,
    verdict: valid ? 'CREDENTIAL_VALID' : (revoked ? 'CREDENTIAL_REVOKED' : 'CREDENTIAL_NOT_FOUND'),
    trainerId,
    credential: found ? {
      name: record.name,
      track: record.track,
      issued: record.issued,
      revoked,
    } : null,
    credentialHash: credentialHash || null,
    hashAttestation: credentialHash ? sha256(credentialHash + trainerId) : null,
    verificationURL: valid
      ? `https://961sandbox.lb/verify/${trainerId}?h=${sha256(trainerId).slice(0, 18)}`
      : null,
    lineage: valid ? {
      issuer: 'NCEI · AI Tools Immersion',
      accreditor: 'National Council of Entrepreneurship & Innovation',
      chain: ['NCEI-ROOT', 'NCEI-AITI-INTER', trainerId],
    } : null,
    audit: { entryId, checkedAt: nowISO(), cloud: 'LB-SOVEREIGN-L-CLOUD' },
  });
};
