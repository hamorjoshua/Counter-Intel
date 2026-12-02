import { REVIEWS } from './incidents.js';

// Each pair lists the desks on the first and second dispatch rotations.
export const BRANCHES = {
  grid: ['lights', 'bread'], interchange: ['bread', 'post'], provisions: ['meals', 'bunks'],
  breakwater: ['rides', 'bus'], berth: ['post', 'bread'],
  'north-ward': ['bus', 'bunks'], laundry: ['bunks', 'bread'],
  halcyon: ['bus', 'meals'], recital: ['bus', 'rides'],
  'crown-hill': ['lights', 'bread'], bells: ['bus', 'lights'],
  twinbridge: ['bread', 'rides'], towpath: ['post', 'rides'],
  easthaven: ['meals', 'post'], ice: ['meals', 'bunks'],
};

// When a recall displaces ward meals or hostel guests, desks check the
// replacement bus service or the post round sharing its vehicles.
export const RECALL_FORWARDS = { meals: ['bus', 'post'], bunks: ['bus', 'post'] };

export const FORWARDS = {
  bread: ['meals', 'bunks'], bus: ['rides', 'post'], lights: ['bus', 'bunks'],
  post: ['bread', 'meals'],
};

// Intake happens one shift after dispatch. Occupied desks have three shifts
// of paperwork after a verdict, even when their decision is already filed.
export const PAPERWORK_SHIFTS = 3;

export function dispatchDesks(state, pair) {
  const firstOnDuty = Math.floor((state.shift - 1) / 3) % 2 === 0;
  return pair.map((review, index) => {
    const district = REVIEWS[review].district;
    const file = state.assessments.find(f => f.districtId === district)
      ?? state.pending.find(p => p.assessment.districtId === district)?.assessment;
    const freeAt = Math.max(state.reopenAt[district] ?? 0, file ? file.deadline + PAPERWORK_SHIFTS : 0);
    return { review, teams: state.assignments[district] ?? 0, onDuty: firstOnDuty === (index === 0),
      freeAt, busy: freeAt > state.shift + 1 };
  });
}

export function dispatchOdds([first, second]) {
  const staffing = .14 * (first.teams - second.teams);
  const workload = .40 * (Number(second.busy) - Number(first.busy));
  return Math.max(.10, Math.min(.90, .5 + staffing + workload + (first.onDuty ? .04 : -.04)));
}
