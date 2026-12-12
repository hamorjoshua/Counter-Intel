import { CAMPAIGN_KEY, cityById, newCampaign, restoreCampaign } from './campaign.js';

// The UI loads one station per page. A posting or cross-city import reloads the page.
function readCampaign() {
  if (typeof document === 'undefined' || !document.querySelector('#app[data-campaign]')) return newCampaign();
  try {
    return restoreCampaign(localStorage.getItem(CAMPAIGN_KEY));
  } catch {
    return newCampaign();
  }
}

export const initialCampaign = readCampaign();
export const pack = cityById(initialCampaign.cityId).pack;
export const { station, SECTORS, AGENTS } = pack;
