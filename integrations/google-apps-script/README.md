# Apply the Meta attribution filter to the existing Sheets script

`Code.gs` is a complete replacement of the script supplied by the owner. It keeps the same tab, headers, owner notifications, confirmation emails, partial-to-complete row updates, qualified-lead trigger, and recent-activity functions. Tokens remain in existing Script Properties, not in this file.

The conversion rule accepts the owner's current `utm_source=MetaAds&utm_medium=MetaAds` link, case-insensitively, with any campaign name. Standard Meta paid UTM combinations are also accepted. Plain/organic links, Google ad links, old cookies, or `fbclid` alone cannot qualify. Both `Lead` and `QualifiedLead_MetaAds` send functions check the rule. The manual dropdown reads the source/medium from the saved row. Saving a lead or sending owner notifications does not depend on eligibility. Non-ad retries use `lead_id` for deduplication even without a Meta `event_id`.

## Install

1. In the **existing** bound Apps Script project, replace the contents of its `Code.gs` with this complete file. Keep a copy of the old script for rollback. Do not add a second file with duplicate functions.
2. Save. Keep existing Script Properties (`CAPI_TOKEN`, `PIXEL_ID`, optional `CAPI_TEST_CODE`) and the installed `onSheetEdit` trigger.
3. Choose **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** on the existing web-app deployment. Keep its access settings and URL. No change to `APPS_SCRIPT_URL` is needed.
4. Deploy the accompanying website changes as well. The GitHub push remains blocked until a connected account has write permission.

Local regression tests mock Google services, email, and Meta. They verify that direct partial/complete leads update one row, owner emails still send, direct manual qualification sends nothing, paid leads send one deduplicated Lead, and paid manual qualification sends once. No real Sheets rows or Meta events were created during these tests. `testCapi()` now requires `CAPI_TEST_CODE` before sending a test event.

This does not remove events already recorded by Meta. The external Apps Script project has not been changed automatically by preparing this file.
