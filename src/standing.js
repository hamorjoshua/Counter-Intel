// The commission counts settled files. Register accusations enter the same
// docket at their verdict, so an open chain never contributes a finding.
export const REVIEW_SIZE = 24;

function emptyDocket() {
  return { files: 0, helped: 0, falseAlerts: 0, missed: 0, wrongful: 0, exposed: 0, cuts: 0 };
}

export function startingStanding() {
  return { cityCharter: false, terms: 'ordinary', handled: 0, reviews: 0, docket: emptyDocket(), findings: [] };
}

export const mandates = {
  ordinary: 'District desks follow ordinary filing rules.',
  supervised: 'Public advisories and published findings need a supporting independent report.',
  independent: 'The bureau may hire a relief clerk as soon as a copy is sent.',
};

export function recordCase(state, truth, choice) {
  const standing = state.standing;
  standing.docket.files++;
  if (truth && (choice === 'narrow' || choice === 'broad')) {
    standing.handled++;
    standing.docket.helped++;
  } else if (truth && choice === 'dismiss') standing.docket.missed++;
  else if (!truth && choice === 'broad') standing.docket.falseAlerts++;
}

export function reviewDocket(state) {
  const standing = state.standing;
  const d = standing.docket;
  if (d.files < REVIEW_SIZE) return;
  const errors = d.missed + 2 * (d.falseAlerts + d.wrongful) + Math.max(0, d.cuts - 1);
  const successes = d.helped + 2 * d.exposed;
  standing.terms = errors >= 4 && errors > successes ? 'supervised'
    : successes >= 4 && successes >= 2 * errors ? 'independent' : 'ordinary';
  const detail = mandates[standing.terms];
  const fields = { 'Cases reviewed': d.files, 'Confirmed interventions': d.helped, 'Plants exposed': d.exposed,
    'Missed disruptions': d.missed, 'False public alerts': d.falseAlerts, 'Wrongful accusations': d.wrongful, 'Sources cut': d.cuts };
  standing.findings.unshift({ shift: state.shift, detail, fields });
  standing.findings.length = Math.min(standing.findings.length, 8);
  standing.reviews++;
  standing.docket = emptyDocket();
  return detail;
}

export function cityRemit(state) {
  return !!state.standing?.cityCharter || (state.standing?.reviews >= 4 && state.standing.handled >= 16 && state.trust >= 75);
}

export function restoreStanding(saved) {
  const standing = saved.standing;
  if (!standing) return startingStanding();
  if (standing.cityCharter !== undefined) return standing;
  // The earlier preview issued grid referrals without retaining a charter.
  const active = Object.values(saved.origins ?? {}).find(o => o.type === 'grid');
  const settled = saved.routeArchive?.find(r => r.type === 'grid');
  const last = active ?? settled;
  if (!last) return { ...standing, cityCharter: cityRemit(saved) };
  return { ...standing, cityCharter: true,
    lastReferral: { type: 'grid', deadline: active?.deadline ?? settled.shift, review: standing.reviews } };
}

// Internal capacity affects issuance only. Public estimates still describe
// the event conditional on a genuine notice, at its original service rate.
export function plantRate(base, capacity = 0) {
  return Math.min(1 / 3, base * (1 + capacity / 12));
}
