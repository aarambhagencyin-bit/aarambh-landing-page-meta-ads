// Current-visit UTM labels determine campaign eligibility. A Facebook cookie
// or fbclid by itself can also come from an organic/shared link.
const META_SOURCES = new Set(['metaads', 'meta_ads', 'meta', 'facebook', 'fb', 'instagram', 'ig', 'messenger', 'msg', 'an', 'audience_network']);
const PAID_MEDIA = new Set(['metaads', 'meta_ads', 'paid', 'paid_social', 'paidsocial', 'cpc', 'ppc', 'social_paid', 'social_ads', 'paid_ads', 'ads']);
function label(value: unknown): string {
  return typeof value === 'string' ? value.trim().toLowerCase().replace(/[\s-]+/g, '_') : '';
}
export function isMetaAdVisit(utms: { utm_source?: unknown; utm_medium?: unknown } | null | undefined): boolean {
  return META_SOURCES.has(label(utms?.utm_source)) && PAID_MEDIA.has(label(utms?.utm_medium));
}
