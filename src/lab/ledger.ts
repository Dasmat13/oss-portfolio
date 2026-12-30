import { ALL_PULL_REQUESTS } from '../data/portfolioData';

export const merges = ALL_PULL_REQUESTS.filter((p) => p.state === 'merged').sort((a, b) =>
  (b.mergedAt || b.updated_at).localeCompare(a.mergedAt || a.updated_at),
);
export const fleetNames = [...new Set(ALL_PULL_REQUESTS.map((p) => p.repo))].sort();
export const landmarks = [
  [1, 'First Light', 'Lighthouse'],
  [25, 'Breakwater', 'Jetty'],
  [50, 'Trade route', 'Windmill'],
  [100, 'Centenary', 'Fortress'],
  [150, 'North Star', 'Observatory'],
  [200, 'High tide', 'Palace'],
  [300, 'Deep blue', 'Aqueduct'],
  [500, 'Far shores', 'Citadel'],
] as const;
export const beacons = landmarks.filter(([count]) => merges.length >= count);
export function recall(key: string) {
  try {
    const v = JSON.parse(localStorage.getItem('odyssey-v1-' + key) || '[]');
    return Array.isArray(v)
      ? [...new Set<number>(v.filter((n) => Number.isInteger(n) && n >= 0 && n < 32))]
      : [];
  } catch {
    return [];
  }
}
export function save(key: string, values: number[]) {
  try {
    localStorage.setItem('odyssey-v1-' + key, JSON.stringify(values));
  } catch {
    /* Session only in private windows. */
  }
}
