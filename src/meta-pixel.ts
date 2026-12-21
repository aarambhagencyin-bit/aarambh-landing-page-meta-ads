import { isMetaAdVisit } from './lead-capture/adAttribution';

const PIXEL_ID = '1740121744339013';
const query = new URLSearchParams(window.location.search);
let eligible = isMetaAdVisit({ utm_source: query.get('utm_source'), utm_medium: query.get('utm_medium') });
if (/\/thank-you(?:\.html)?$/.test(window.location.pathname)) {
  eligible = false;
  try {
    const confirmation = JSON.parse(sessionStorage.getItem('aarambh_form_confirmation') || 'null');
    eligible = query.get('meta_ad') === '1' && confirmation?.is_meta_ad_lead === true;
  } catch { /* Without current submission context, do not send ad events. */ }
}

if (eligible) {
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
    document.head.appendChild(script);
  }
  let externalId = '';
  try {
    externalId = localStorage.getItem('aarambh_xid') || crypto.randomUUID();
    localStorage.setItem('aarambh_xid', externalId);
  } catch { /* Storage is optional. */ }
  host.fbq('init', PIXEL_ID, externalId ? { external_id: externalId } : {});
  host.fbq('track', 'PageView');
}
