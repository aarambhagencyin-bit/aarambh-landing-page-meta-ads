# Aarambh brand implementation · December 2026

Sources: **Aarambh brand kit.pdf** (24 pages) and **Aarambh-Web-Kit.zip**, supplied by the owner. The document is a design reference. Its stationery, publishing and social media examples do not authorize changes to external accounts.

## Applied rules

| PDF pages | Website treatment |
| --- | --- |
| 1–3 | Crafted, editorial presentation; original vector logos supplied by the Web Kit, with no font recreation. |
| 4–5 | Original ink navbar/full logos and light footer logos retain its proportions, saffron drop, flourish, and clear space equal to the drop height. Full logo minimum: 120 CSS pixels. Smaller uses require the original आ mark. |
| 6 | Parchment `#EAD5B3`, ink `#1E1A16`, saffron `#E2621B`, Neel `#24476B`, gold `#C9973A`, Sindoor `#B8321C`. Saffron is restricted to actions and small accents; gold is decorative rather than small text. |
| 7 | Original typography uses Cormorant Garamond headings, Cinzel labels, and Inter body/controls. The owner subsequently requested greater funnel readability: landing/thank-you headings and labels now use Inter, with Cormorant retained for the brand tagline. Privacy retains its original display typography. Amita remains reserved for Hindi; no typed logo substitution. |
| 8 | Exact tagline in the hero and all three page footers, contained as a complete phrase in each placement. |
| 9–12 | Paper texture and fine gold rules translate the document examples into web styling. No stationery or invoice changes. |
| 13–14 | Light header, ink footer, Neel hero, saffron actions. Owner selected the existing ads headline and visible two-step form instead of the PDF's tagline-only hero. |
| 15–22 | Portfolio containers use the new palette. Existing client imagery, posters, videos, team photographs, social profiles, and publishing schedules are preserved. |
| 23–24 | Flat surfaces; no logo stretching, outlining, gradients, glows, screenshots, or placement directly over busy photos. Tagline and existing contact details retained. |

The Web Kit defines warm white `#FBF6EE` and muted ink `#5A4630`; these replace the earlier provisional values. The light surface, controls, notifications, sticky CTA, tabs, pricing, dialogs, privacy page and confirmation states share the brand tokens in `style.css`. The four supplied WebP paper textures replace the temporary grain. Neel texture is used for the hero and system panel, ink for footers, and light/parchment textures for the corresponding sections. Source assets are used without recoloring or rasterizing the vector logos.

The owner selected white text for landing-page primary CTAs. Their deeper saffron interface shade `#C45119` and hover/focus shade `#B84916` keep white labels readable, including compact header buttons. The original `#E2621B` saffron remains exact in logos and the brand palette. Neel and warm white style secondary WhatsApp actions; the recognizable WhatsApp icon remains.

## Funnel readability and CTA clarity

The landing header scrolls normally with the page. Desktop keeps the original 120px logo; the owner's subsequent mobile request uses a smaller 96px original vector with a readable Inter “Marketing Agency” label beneath it. This explicit mobile size preference overrides the PDF's 120px minimum while preserving the artwork and proportions. The phone header remains under 74px. The anchor offset reserves only a 12px gap when the header does not overlay content. Inter makes headings, labels and the mobile countdown easier to scan. Selective parchment highlights emphasize the free review, buying intent, outcomes and existing offer details.

The form has one introduction per step, a compact progress bar, 24px between field groups, 8px between labels and inputs, and a quiet trust footer. Step two uses native dropdowns for category, challenge and timing, with the same answer values, scoring and payloads. Its optional status and Skip & Finish action remain visible. Consent stays directly below Continue. CTA labels and fixed-size arrow icons occupy separate flex items, so an icon cannot wrap onto its own line. The hero CTA is also visible on desktop. Primary actions receive two short halo pulses on entering view, totaling 2.3 seconds; reduced motion disables them, including live preference changes.

All five qualification fields stay visible, as requested by the owner. Challenge/timing labels are shorter while stored answer values stay consistent with scoring. Website and Instagram share one desktop row and stack on phones. Skipping retains valid supplied answers. The current Apps Script update stores canonical fields and scoring and replaces empty legacy email rows; it must be published separately in Google.

## Integrated original assets

`Aarambh-Web-Kit.zip` resolves all pending logo assets. The ZIP README/CSS are reference material; their sample domains, alternate hero copy, global styling and button shadow do not replace the owner's approved layout or accessible button treatment.

- `assets/brand/logos/` contains the supplied pure-vector logos, marks and bindu. Landing/thank-you headers use the compact ink logo at 120px on desktop and the owner's requested 96px on phones, with a separate readable agency descriptor. Privacy retains its 120px header. All three footers use the full light logo at 176px. Each image keeps its intrinsic aspect ratio and includes clear space around the artwork.
- Root favicon files include the SVG, ICO, 16/32px PNG fallbacks, Apple touch icon, Android 192/512px icons and the provided manifest. Each page links the favicon set and manifest, whose icon paths resolve to the root files.
- `assets/brand/og-image.jpg` is the supplied 1200 × 630 sharing image. The existing canonical website origin is retained in metadata; the ZIP's example deployment domain is not adopted.
- `assets/brand/backgrounds/` contains the four supplied WebP textures. Unused PNG logo alternatives and JPEG texture duplicates are not downloaded by the site.
- Temporary text logos, letter favicon, paper grain and sharing artwork have been removed. No designer asset dependency remains.

The local preview serves JPEG, ICO and webmanifest files with their corresponding MIME types.

## Scrolling

The landing page uses pinned Lenis 1.3.32 in its own local bundle, independently of the React form. A single animation loop smooths desktop wheel/trackpad input with `lerp: 0.1`; touch and keyboard scrolling remain native. Reduced-motion preferences are honored live. Same-page links measure the header and use a 12px gap. Booking links focus the form after arrival; interrupted navigation cancels the focus callback. The fresh-visit guard releases on trusted input. Media dialogs stop the page scroller and retain native inner scrolling; closing restores the page and triggering control. The CSS and anchor links work natively if the enhancement cannot load. The thank-you and privacy pages use native scrolling.

## Personalised thank-you experience

The thank-you page has a readable personalised headline, one primary WhatsApp action, a Neel review brief based on submitted category/challenge/timing, and three clear next steps. The response promise is one working day for confirmed contact captures; unconfirmed requests explain how to send details before that follow-up. The brief hides only absent answers and never invents an assigned adviser, appointment or qualification result. Its preparation prompt helps the visitor arrive with a useful goal.

Names and answers come from the existing session confirmation, are length-limited and inserted as text. Only the last four digits of the submitted phone appear on the page; full details are included in the WhatsApp message for the visitor to review and send. Personal information stays out of the page URL/title. Received, contact-only, queued, failed and anonymous states use distinct truthful copy. A static check replaces the old disappearing animated tick. The separate `thank-you.css` and `thank-you.js` do not alter form delivery or create another Lead event. Existing queue retries and paid-only Pixel gating remain in place.

## View animations

Headings, story blocks, cards, and the lower form fade in and rise 16px over 650ms with up to 180ms of group stagger. IntersectionObserver reveals each item once. Content remains visible without the enhancement. Focus reveals a containing form immediately. Reduced motion disables the effect, including when the preference changes during a visit.

## Build and review

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run dev
```

With the local preview running in a separate terminal:

```sh
npm run test:browser
```

The browser checks use the installed Chrome on macOS, or Playwright Chromium elsewhere (`npx playwright install chromium`). `BROWSER_EXECUTABLE` can select another Chromium executable. `PREVIEW_URL` selects a local preview origin. Tests mock `/api/lead` and IP lookup and suppress analytics, so they create no real CRM leads. Screenshots are written to ignored `output/brand-review/`.

Review covers 360, 390, 768 and 1440px layouts across all three pages, wheel smoothing, CTA focus, interrupted scrolling, native keyboard and touch input, horizontal carousels, dialog scroll containment, live reduced motion, missing scroll bundle fallback, one-time view animations, and both completed and skipped optional form answers. Actual Safari and physical-device feel should be checked during final owner review. GitHub push is authorized by the owner; the linked Vercel project deploys from `main`.

## Form completion and existing connection

Browser autofill previously filling the hidden `company_fax_hp` field could take the client directly to bare `thank-you.html` before it sent any request. The client trap and that redirect have been removed. Continue now opens step two after valid contact details; the thank-you navigation happens through completion/Skip & Finish and includes the actual delivery status. A browser regression simulates an unexpected autofilled hidden field in both form locations, fills all five follow-up answers, and checks both revisions. A separate integration regression runs actual client payloads through the API and mocked Apps Script, verifying one Complete row, all seven supplied values, once-per-stage owner alerts and no Meta events for direct traffic. Existing Sheet storage names remain `business_type`, `ads_situation`, `start_timing`, and the combined `website_or_instagram` cell.

The form shows the percentage of valid details answered out of seven. Step two adds the answered/remaining count. The progress bar stays in normal flow and distinguishes answer completeness from successful delivery. Encouragement explains how details improve the free review, without adding scarcity or removing Skip & Finish. The existing Apps Script connection is retained through `APPS_SCRIPT_URL`, including its flat payload and acknowledgement format, with cached old forms supported. Automated compatibility tests mock upstreams and create no live leads. A separately owner-approved direct test used one shared enquiry ID for partial and completed submissions; both live API requests returned a confirmed save after the web app was made accessible to unsigned-in requests.

On contact-save failure, the form offers a plain-language retry using the same enquiry ID and an optional WhatsApp action. Technical CRM wording is removed. Skip & Finish has a 44px tap target, and the recovery actions are separated by 24px from the form and 12px from each other. Delivery failures continue to produce pending/failed confirmation states rather than a false success.

## Paid-visit tracking

Meta tracking is now gated by the current URL, including the supplied `MetaAds` / `MetaAds` convention. Campaign names are unrestricted. Browser bootstrap, browser Lead events, payloads and the relay use the same eligibility rule. Direct enquiries still save normally. A ready-to-paste replacement of the supplied Apps Script is included under `integrations/google-apps-script/Code.gs`; that external project must be updated separately to enforce filtering on manual qualified events too. Website and Apps Script tests mock Meta, Sheets and email services, with no real test enquiries or campaign events sent.
