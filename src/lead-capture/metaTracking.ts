import { isMetaAdVisit } from './adAttribution';

const STORAGE_KEY = 'aarambh_form_meta_attribution';
let clientIpRequest: Promise<string | null> | null = null;
const UTM_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'ad_id', 'adset_id', 'campaign_id'
] as const;

export type Utms = Record<(typeof UTM_KEYS)[number], string | null>;

export type MetaTracking = {
  fbclid: string | null;
  fbc: string | null;
  fbp: string | null;
  client_ip_address: string | null;
  client_user_agent: string;
  event_source_url: string;
  utms: Utms;
};

function cookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function captureMetaTracking(): MetaTracking {
  let saved: Partial<MetaTracking> = {};
  try {
    const value = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    if (value && typeof value === 'object' && !Array.isArray(value)) saved = value;
  } catch { /* unavailable */ }
  const query = new URLSearchParams(window.location.search);
  const utms = Object.fromEntries(
    UTM_KEYS.map((key) => [key, query.get(key) || null])
  ) as Utms;
  const eligible = isMetaAdVisit(utms);
  const fbclid = eligible ? query.get('fbclid') || null : null;
  const storedFbc = cookie('_fbc');
  const fbc = fbclid ? (storedFbc?.endsWith(`.${fbclid}`) ? storedFbc : `fb.1.${Date.now()}.${fbclid}`) : null;
  const tracking: MetaTracking = {
    fbclid,
    fbc,
    fbp: eligible ? cookie('_fbp') : null,
    client_ip_address: saved.client_ip_address || null,
    client_user_agent: navigator.userAgent,
    event_source_url: window.location.href,
    utms
  };
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(tracking)); } catch { /* unavailable */ }
  return tracking;
}

export function fetchClientIp(): Promise<string | null> {
  if (!clientIpRequest) {
    clientIpRequest = (async () => {
      try {
        const response = await fetch('https://api.ipify.org?format=json', {
          cache: 'no-store', signal: AbortSignal.timeout(4000)
        });
        if (!response.ok) return null;
        const data = await response.json() as { ip?: unknown };
        if (typeof data.ip !== 'string' || !data.ip.trim()) return null;
        const saved = captureMetaTracking();
        saved.client_ip_address = data.ip;
        try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* unavailable */ }
        return data.ip;
      } catch {
        return null;
      }
    })();
  }
  return clientIpRequest;
}

export function fireStep1LeadEvent(eventId: string, tracking: MetaTracking): void {
  if (isMetaAdVisit(tracking.utms) && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {}, { eventID: eventId });
  }
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}
