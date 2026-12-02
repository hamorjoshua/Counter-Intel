import { REVIEWS } from './incidents.js';

// Each pair lists the desks on the first and second dispatch rotations.
export const BRANCHES = {
  breakwater: ['rides', 'bus'], berth: ['post', 'bread'],
  'north-ward': ['bus', 'bunks'], laundry: ['bunks', 'bread'],
  halcyon: ['bus', 'meals'], recital: ['bus', 'rides'],
  'crown-hill': ['lights', 'bread'], bells: ['bus', 'lights'],
  twinbridge: ['bread', 'rides'], towpath: ['post', 'rides'],
  easthaven: ['meals', 'post'], ice: ['meals', 'bunks'],
};

export const FORWARDS = {
  bread: ['meals', 'bunks'], bus: ['rides', 'post'], lights: ['bus', 'bunks'],
  post: ['bread', 'meals'],
};

export function dispatchOdds(state, pair) {
  const [a, b] = pair.map(key => state.assignments[REVIEWS[key].district] ?? 0);
  const firstOnDuty = Math.floor((state.shift - 1) / 3) % 2 === 0;
  const occupied = pair.map(key => {
    const district = REVIEWS[key].district;
    return state.assessments.some(f => f.districtId === district && f.deadline > state.shift + 1)
      || state.pending.some(p => p.assessment.districtId === district && p.assessment.deadline > state.shift + 1)
      || (state.reopenAt[district] ?? 0) > state.shift + 1;
  });
  const availability = Number(occupied[1]) - Number(occupied[0]);
  return Math.max(.15, Math.min(.85, (firstOnDuty ? .72 : .28) + .10 * (a - b) + .40 * availability));
}
