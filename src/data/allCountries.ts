/**
 * Final country list shown in the app, in display order.
 * Germany and Sweden: countriesData.ts. All others: countryConfigs.ts (built by buildCountry.ts).
 */
import type { Country } from '../types/study';
import { buildCountry } from './buildCountry';
import { countryConfigs } from './countryConfigs';
import { detailedCountries } from './countriesData';

const ORDER = [
  'usa', 'canada', 'germany', 'sweden', 'france', 'spain', 'italy', 'portugal', 'switzerland',
  'finland', 'norway', 'uk', 'austria', 'denmark', 'australia', 'japan', 'hungary',
];

const byId: Record<string, Country> = {
  ...Object.fromEntries(detailedCountries.map((c) => [c.id, c])),
  ...Object.fromEntries(Object.entries(countryConfigs).map(([id, cfg]) => [id, buildCountry(cfg)])),
};

export const countries: Country[] = [
  ...ORDER.filter((id) => byId[id]).map((id) => byId[id]),
  ...Object.keys(byId).filter((id) => !ORDER.includes(id)).map((id) => byId[id]),
];
