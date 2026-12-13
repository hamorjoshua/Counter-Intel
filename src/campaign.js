import veyr from './cities/veyr/index.js';
import third from './cities/third/index.js';
import winter from './cities/winter/index.js';

// The campaign: the cities a career passes through, in order, one way only. Each city keeps its own station save;
// the campaign file records where the station is now, any posting order from headquarters, and the closing
// reports of the cities already left. Nothing here touches the DOM, so the rules can be tested on their own.

// The standalone week has its own campaign, station files and notebook keys.
export const winterPlaytest = typeof location!=='undefined' && new URLSearchParams(location.search).get('playtest')==='winter';
const slot = winterPlaytest ? 'playtest-' : '';
export const CAMPAIGN_KEY = slot+'counterintel-campaign-v1';
const CAMPAIGN_VERSION = 1;

// Cities not yet built are listed but closed: a posting to one waits until it opens.
export const CITIES = [
  { pack: veyr, id: 'veyr', name: 'Veyr', season: 'Autumn 1951', saveKey: slot+'counterintel-veyr-station-v1', open: true },
  { pack: winter, id: 'winter', name: winter.station.name, season: 'Winter', saveKey: slot+'counterintel-winter-station-v1', open: false },
  { pack: third, id: 'third', name: third.station.name, season: 'Spring 1952', saveKey: slot+'counterintel-third-station-v1', open: false },
];

export const POSTING = {
  handoverDays: 3,      // days between the order and the day the station is handed over
  deadlineDay: 30,      // posted anyway, mole or no mole
  recallTrust: -6,      // recalled early at or below this standing
  readyFindings: 2,     // settled findings needed on every agent still on the books
  carriedShare: .5,     // share of the closing standing carried to the next station
};

export const cityById = id => CITIES.find(city => city.id === id);
export const nextCity = id => CITIES[CITIES.findIndex(city => city.id === id) + 1] ?? null;

function canEnter(city, preview) {
  return Boolean(city?.pack && (city.open || preview === true));
}

export function canTakePosting(campaign) {
  return Boolean(campaign.posting && canEnter(nextCity(campaign.cityId), campaign.posting.debug));
}

export function newCampaign() {
  return { version: CAMPAIGN_VERSION, ...(winterPlaytest ? {cityId:'winter',preview:true} : {cityId:CITIES[0].id}), posting: null, closed: [], carried: null };
}

export function restoreCampaign(json) {
  if (!json) return newCampaign();
  try {
    const campaign = JSON.parse(json);
    if (campaign?.version !== CAMPAIGN_VERSION || !canEnter(cityById(campaign.cityId), campaign.preview) || !Array.isArray(campaign.closed)) return newCampaign();
    const posting = campaign.posting;
    if (posting && (posting.cityId !== campaign.cityId || !['mole', 'deadline', 'recall'].includes(posting.reason) ||
        !Number.isInteger(posting.ordered) || !Number.isInteger(posting.leaveDay))) campaign.posting = null;
    return campaign;
  } catch {
    return newCampaign();
  }
}

// Why headquarters would post the station today, if it would. A recall outranks everything; a caught mole needs a
// readiness record on every agent still on the books; the deadline posts the station regardless.
export function postingReason(view) {
  if (view.hq.trust <= POSTING.recallTrust) return 'recall';
  const caught = view.agents.some(agent => agent.referral === 'confirmed');
  if (caught && stationReady(view)) return 'mole';
  if (view.day >= POSTING.deadlineDay) return 'deadline';
  return null;
}

export const stationReady = view => view.agents.every(agent => agent.loss || agent.record.total >= POSTING.readyFindings);

export function orderPosting(campaign, view, reason = postingReason(view)) {
  if (campaign.posting || !reason) return campaign;
  return { ...campaign, posting: { cityId: campaign.cityId, reason, ordered: view.day, leaveDay: view.day + POSTING.handoverDays } };
}

export const handedOver = (campaign, day) => Boolean(campaign.posting) && day >= campaign.posting.leaveDay;

// The whole picture, released only as the station is handed over: who worked for the Directorate, whether they
// were caught, the cable record and how each agent ended. `state` is the city's full save, not the station view.
export function closingReport(state, view, campaign) {
  const confirmed = view.agents.filter(agent => agent.referral === 'confirmed').map(agent => agent.id);
  const moles = [...new Set([...confirmed, ...[state.doubleAgent].filter(Boolean)])];
  const standing = agent => agent.referral === 'confirmed' ? `Referred · ${cityById(campaign.cityId).pack.station.service} source`
    : agent.referral === 'cleared' ? 'Referred · cleared by inquiry' : agent.suspended ? 'Suspended'
    : agent.loss ? 'Lost to the station' : 'Active';
  return {
    cityId: campaign.cityId,
    reason: campaign.posting?.reason ?? null,
    firstDay: 1,
    lastDay: view.day,
    moles: moles.map(id => ({ id, codename: view.agents.find(agent => agent.id === id).codename, caught: confirmed.includes(id),
      successor: id === state.doubleAgent && Boolean(state.handler?.successor || state.investigation) })),
    cables: { sent: view.hq.sent, correct: view.hq.correct, incorrect: view.hq.incorrect, held: view.hq.held, pending: view.hq.pending },
    agents: view.agents.map(agent => ({ id: agent.id, codename: agent.codename, standing: standing(agent),
      correct: agent.record.correct, total: agent.record.total, directorate: moles.includes(agent.id) })),
    trust: view.hq.trust,
    carried: Math.round(view.hq.trust * POSTING.carriedShare * 100) / 100,
  };
}

// Take up the posting. The city is closed for good and its report kept; the station moves on only if the next city
// is open. Until then the order stands and the current city stays in the station's hands.
export function takePosting(campaign, report) {
  const next = nextCity(campaign.cityId);
  if (!canTakePosting(campaign)) return { campaign, moved: false, next };
  return {
    campaign: { ...campaign, cityId: next.id, preview: !next.open, posting: null, closed: [...campaign.closed, report], carried: { trust: report.carried, from: campaign.cityId } },
    moved: true, next,
  };
}
