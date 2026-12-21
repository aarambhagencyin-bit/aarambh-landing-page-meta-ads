# Apply the Meta attribution filter to the existing Sheets script

For the screenshots about match quality, deduplication and PageView coverage, follow the [deployment and Events Manager verification guide](../../docs/meta-events-rollout.md). Update this script before publishing the accompanying website PageView route.

`Code.gs` is a complete replacement of the script supplied by the owner. It keeps the same tab, headers, owner notifications, confirmation emails, partial-to-complete row updates, qualified-lead trigger, and recent-activity functions. Tokens remain in existing Script Properties, not in this file.

The conversion rule accepts the owner's current `utm_source=MetaAds&utm_medium=MetaAds` link, case-insensitively, with any campaign name. Standard Meta paid UTM combinations are also accepted. Plain/organic links, Google ad links, old cookies, or `fbclid` alone cannot qualify. Both `Lead` and `QualifiedLead_MetaAds` send functions check the rule. The manual dropdown reads the source/medium from the saved row. Saving a lead or sending owner notifications does not depend on eligibility.

## One enquiry, one lead

- The shared `lead_id` identifies an enquiry. Partial, complete, retries, and later richer answers update one row. A late partial cannot downgrade a completed enquiry. A genuinely new enquiry with a new ID can create another row even if the phone number is the same.
- Legacy requests without `lead_id` use `lead_session_id`, then `event_id`, then a deterministic phone fallback. The current website already supplies the same ID for both stages.
- Durable timestamps and event IDs are stored in new columns appended automatically to the existing Sheet. Duplicate protection does not expire with CacheService. Existing `meta_lead_sent_at` and `qualified_sent_at` values are respected.
- Meta Lead uses the initial browser event ID, and retries reuse the same ID and event time. Completion never creates another standard Lead after success. Only a response confirming `events_received > 0` marks a Meta delivery successful.
- Both submission and qualified-edit processing acquire the same script lock. Manual/automatic qualification shares one stored qualified event ID and success timestamp per enquiry.
- Paid PageViews can take a separate path that never opens Sheets or sends lead emails. Set the website server's `META_PAGEVIEW_RELAY_ENABLED=true` only after excluding/replacing any overlapping PageView integration; the screenshots already show an existing server sender. The new relay shares browser/server PageView IDs/times and visitor IDs using the same `CAPI_TOKEN` and `PIXEL_ID` properties. Anonymous visitors are not assigned invented phone/email/country data.
- Lead sends the real shared visitor ID, current available Meta cookies and original event time. The visitor IP is retained for a later qualification signal. Contact names are normalized before hashing.
- Owner alerts remain one partial notification and one completion update. Retries do not resend those notifications or the lead's confirmation email once their successful delivery is stamped. These two stage messages do not represent two leads.
- Unknown Meta delivery is retried only within 47 hours of the first attempt, conservatively inside Meta's 48-hour browser/server deduplication window. After that, the lead stays in Sheets and the script logs the unresolved delivery instead of sending a new potentially duplicate event. It does not promise third-party exactly-once delivery across arbitrary outages.

References: [Apps Script shared locks](https://developers.google.com/apps-script/reference/lock/lock-service), [Meta event ID deduplication](https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events).

## Install

1. In the **existing** bound Apps Script project, replace the contents of its `Code.gs` with this complete file. Keep a copy of the old script for rollback. Do not add a second file with duplicate functions.
2. Save. Keep existing Script Properties (`CAPI_TOKEN`, `PIXEL_ID`, optional `CAPI_TEST_CODE`) and the installed `onSheetEdit` trigger.
3. Choose **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** on the existing web-app deployment. Use **Execute as: Me** and **Who has access: Anyone**, including unsigned-in visitors, so Vercel can reach it without Google login. Keep the same URL. No change to `APPS_SCRIPT_URL` is needed.
4. Deploy accompanying website changes through the existing repository's `main` branch, which is connected to Vercel.

Local regression tests mock Google services, email, and Meta. They cover repeated partial/full submissions, fresh executions with an empty cache, out-of-order delivery, later richer answers, missing legacy IDs, uncertain Meta responses, expiry of the safe retry window, distinct later enquiries, and once-per-stage notifications. No real Sheets rows or Meta events were created during these tests. `testCapi()` requires `CAPI_TEST_CODE` before sending a test event.

This does not remove events already recorded by Meta. The external Apps Script project has not been changed automatically by preparing this file.
