import { isMetaAdVisit } from './lead-capture/adAttribution';
import { captureMetaTracking, getMetaExternalId, type Utms } from './lead-capture/metaTracking';

const PIXEL_ID = '1740121744339013';
const query = new URLSearchParams(window.location.search);
let eligible = isMetaAdVisit({ utm_source: query.get('utm_source'), utm_medium: query.get('utm_medium') });
let confirmedUtms: Utms | undefined;
if (/\/thank-you(?:\.html)?$/.test(window.location.pathname)) {
  eligible = false;
  try {
    const confirmation = JSON.parse(sessionStorage.getItem('aarambh_form_confirmation') || 'null');
    eligible = query.get('meta_ad') === '1' && confirmation?.is_meta_ad_lead === true;
    if (eligible) {
      confirmedUtms = JSON.parse(sessionStorage.getItem('aarambh_form_meta_attribution') || '{}').utms;
      eligible = !!confirmedUtms && isMetaAdVisit(confirmedUtms);
    }
  } catch { /* Without current submission context, do not send ad events. */ }
}

if (eligible) void (async () => {
  // Supply an explicit digest to Pixel and the same raw ID to the relay, which
  // hashes it in Apps Script. Both Meta channels receive exactly the same value.
  const externalId = getMetaExternalId();
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(externalId));
  const externalHash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const eventId = crypto.randomUUID();
  const eventTime = Math.floor(Date.now() / 1000);
  let sent = false;
  const sendServerPageView = () => {
    if (sent) return;
    sent = true;
    const tracking = captureMetaTracking(confirmedUtms);
    // One real PageView, same ID/time on both channels. This route never saves
    // a lead, emails anyone, or sends a Lead conversion.
    void fetch('/api/meta-pageview', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify({ event_id: eventId, event_time: eventTime, ...tracking })
    }).catch(() => { /* Analytics failure must never affect the form. */ });
  };
  type Pixel = ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[][];
    push?: Pixel;
    loaded: boolean;
    version: string;
  };
  const host = window as typeof window & { fbq?: Pixel; _fbq?: Pixel };
  if (!host.fbq) {
    const pixel: Pixel = Object.assign((...args: unknown[]) => {
      if (pixel.callMethod) pixel.callMethod(...args);
      else pixel.queue.push(args);
    }, { queue: [] as unknown[][], loaded: true, version: '2.0' });
    pixel.push = pixel;
    host.fbq = pixel;
    host._fbq = pixel;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.addEventListener('load', sendServerPageView, { once: true });
    document.head.appendChild(script);
  }
  host.fbq('init', PIXEL_ID, { external_id: externalHash });
  host.fbq('track', 'PageView', {}, { eventID: eventId });
  // Save current attribution before a fast form submission / navigation.
  captureMetaTracking(confirmedUtms);
  // SDK blockers must not leave the server signal waiting indefinitely.
  window.setTimeout(sendServerPageView, 1500);
})().catch(() => { /* Analytics initialization cannot block lead capture. */ });
