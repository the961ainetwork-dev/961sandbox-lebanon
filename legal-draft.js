// ─────────────────────────────────────────────────────────────
// Student Tier · Public-Interest AI
// Endpoint: POST /api/student/submit
// Freemium compute allocation for civic projects
// ─────────────────────────────────────────────────────────────

import { ok, bad, preflight, parseBody, sha256, ledgerId, nowISO } from './_lib.js';

const PUBLIC_INTEREST_KEYWORDS = [
  'traffic', 'waste', 'recycling', 'accessibility', 'education',
  'civic', 'public', 'open-source', 'health', 'pollution', 'water',
  'transport', 'student', 'research', 'ngo', 'municipal',
];

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return preflight();
  if (event.httpMethod !== 'POST')   return bad('POST required');

  const { useCase, description, affiliation } = parseBody(event);
  if (!useCase || !description) return bad('Required: useCase, description');

  // Public-interest screening — lightweight heuristic
  const desc = description.toLowerCase();
  const matches = PUBLIC_INTEREST_KEYWORDS.filter(k => desc.includes(k));
  const publicInterestScore = Math.min(1, matches.length / 3);
  const approved = publicInterestScore >= 0.33;

  const quota = approved ? {
    gpuHoursPerMonth: 40,
    storageGB:        25,
    inferenceCallsPerDay: 5000,
    sovereignLLMAccess: true,
  } : null;

  const entryId = ledgerId('STU');

  return ok({
    ok: approved,
    verdict: approved ? 'APPROVED' : 'PENDING_REVIEW',
    useCase,
    affiliation: affiliation || 'unaffiliated',
    screening: {
      publicInterestScore,
      matchedKeywords: matches,
      openSourceRequired: true,
    },
    quota,
    mentorshipAvailable: approved,
    agreement: {
      outputsOpenSourcedByDefault: true,
      attributionRequired: 'NCEI · 961Sandbox Student Tier',
      licenseSuggested: 'MIT or Apache-2.0',
    },
    audit: {
      entryId,
      submittedAt: nowISO(),
      trackingHash: sha256(`${entryId}|${useCase}|${affiliation}`),
      cloud: 'LB-SOVEREIGN-L-CLOUD',
    },
    nextStep: approved
      ? 'Onboarding email sent · provisioning starts within 48h'
      : 'Human review queued · NCEI staff will respond within 5 business days',
  });
};
