// Lightweight, cookie-free visitor journey tracker using sessionStorage.
// Records pages visited in the current session so enquiries include where the visitor came from.

const KEY = 'tv_journey_v1';
const MAX_PAGES = 15;

function readJourney() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJourney(data) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Storage disabled or full; fail silently.
  }
}

export function initTracker() {
  const path = window.location.pathname || '/';
  const existing = readJourney();
  const ref = document.referrer && !document.referrer.startsWith(window.location.origin)
    ? document.referrer
    : '';
  const journey = existing && Array.isArray(existing.pages)
    ? existing
    : { landing: path, referrer: ref || 'Direct', pages: [], startedAt: Date.now() };

  if (journey.pages[journey.pages.length - 1] !== path) {
    journey.pages.push(path);
    if (journey.pages.length > MAX_PAGES) {
      journey.pages = journey.pages.slice(-MAX_PAGES);
    }
  }
  writeJourney(journey);
}

export function getJourneySummary() {
  const journey = readJourney();
  if (!journey || !Array.isArray(journey.pages) || !journey.pages.length) {
    return { landing: window.location.pathname || '/', visitedPages: window.location.pathname || '/' };
  }
  const secs = Math.max(0, Math.round((Date.now() - (journey.startedAt || Date.now())) / 1000));
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  const duration = mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
  const trail = journey.pages.join(' -> ');
  const refPart = journey.referrer && journey.referrer !== 'Direct' ? ` | Ref: ${journey.referrer}` : '';
  return {
    landing: journey.landing || journey.pages[0],
    visitedPages: `${trail} (${duration}${refPart})`,
    trail,
  };
}
