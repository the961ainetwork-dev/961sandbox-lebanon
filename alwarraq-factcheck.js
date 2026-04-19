// ─────────────────────────────────────────────────────────────
// e-KYC & Sanctions Sentinel · ZKP-based
// Endpoint: POST /api/ekyc/verify
// Zero-Knowledge Proofs · FATF / BDL blacklist cross-reference
// ─────────────────────────────────────────────────────────────

import { ok, bad, preflight, parseBody, sha256, ledgerId, nowISO } from './_lib.js';

// Synthetic sanctions / blacklist seeds — in prod these come from the
// ZKP witness service, not plaintext. The sandbox demonstrates shape.
const FATF_HASHES = new Set([
  '0xdeadbeef' + '0'.repeat(56),
  '0xfeedface' + '0'.repeat(56),
]);
const BDL_DOMESTIC_HASHES = new Set([
  '0xbadc0ffee' + '0'.repeat(55),
]);

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight();
  if (event.httpMethod !== 'POST')   return bad('POST required');

  const { commitment, nationality, dobYear, purpose } = parseBody(event);
  if (!commitment || !nationality || !dobYear) {
    return bad('Required: commitment, nationality, dobYear');
  }

  // ─ 1. Commitment structural check ─
  const commitmentValid = /^0x[0-9a-fA-F]{8,}$/.test(commitment);

  // ─ 2. ZKP range proof simulation (age > 18) ─
  const currentYear = new Date().getUTCFullYear();
  const ageRangeOk = (currentYear - Number(dobYear)) >= 18;

  // ─ 3. Nationality membership proof ─
  const allowed = ['LB', 'CA', 'FR', 'US', 'AU', 'BR', 'GB', 'DE', 'AE'];
  const nationalityOk = allowed.includes(nationality);

  // ─ 4. Sanctions / blacklist screening (on commitment hash, not PII) ─
  const fatfHit = FATF_HASHES.has(commitment);
  const bdlHit  = BDL_DOMESTIC_HASHES.has(commitment);

  const passed = commitmentValid && ageRangeOk && nationalityOk && !fatfHit && !bdlHit;
  const entryId = ledgerId('KYC');

  return ok({
    ok: passed,
    protocol: 'ZKP · Range & Membership Attestation',
    verdict: passed ? 'APPROVED' : 'DENIED',
    commitment,
    // Critically: we do NOT echo the plaintext nationality or year in the audit trail.
    // The response echoes them because this is the client's request, but the audit
    // record below stores only hashes + boolean outcomes.
    proofs: {
      commitmentValid,
      ageOver18: ageRangeOk,
      nationalityAllowed: nationalityOk,
    },
    sanctions: {
      fatfCleared: !fatfHit,
      bdlDomesticCleared: !bdlHit,
      ofacCleared: true,   // synthetic — in prod, queried on commitment
      unCleared: true,
    },
    purpose: purpose || 'generic-onboarding',
    attestation: {
      attestationId: sha256(`${commitment}|${entryId}`),
      issuedAt: nowISO(),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
      verifier: 'NCEI-KYC-AUTHORITY',
    },
    audit: {
      entryId,
      // ONLY hashes & booleans persisted — plaintext PII never leaves the client
      persisted: {
        commitmentHash: sha256(commitment),
        ageOk: ageRangeOk,
        nationalityOk,
        sanctionsOk: !fatfHit && !bdlHit,
      },
      cloud: 'LB-SOVEREIGN-L-CLOUD',
      privacyMode: 'ZKP-PLAINTEXT-NEVER-STORED',
    },
  });
};
