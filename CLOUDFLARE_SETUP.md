# Cloudflare Pages setup

## 1. Deploy
1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `sahilagrawal9301-cmyk/SahilUjalaWedding` and branch `main`.
3. Framework preset: **None**. Build command: leave blank. Build output directory: `.` (repository root).
4. Deploy. Guest invitation: `/`. Private admin screen: `/admin.html`.

## 2. Configure admin
In Pages project settings, add encrypted variables:
- `ADMIN_PASSWORD`: strong, unique shared password.
- `SESSION_SECRET`: long random secret (at least 32 random bytes).

Create a Cloudflare KV namespace and bind it under **Settings → Functions → KV namespace bindings**:
- Variable name: `CONTENT_KV`
- Namespace: e.g. `sahil-ujala-content`

Redeploy after setting variables and binding. Admin sessions use signed, HTTP-only, Secure, SameSite cookies with an eight-hour expiry. Never commit credentials to GitHub.

## 3. Connect RSVP to Google Sheets
1. Create a Google Sheet for RSVP responses.
2. Create a Google Apps Script project and paste in `google-apps-script/Code.gs`.
3. In **Project Settings → Script Properties**, set:
   - `RSVP_SPREADSHEET_ID`: the spreadsheet ID.
   - `RSVP_WEBHOOK_TOKEN`: a long random shared token.
4. Deploy the Apps Script as a web app (execute as you; allow access required for the guest endpoint).
5. In Cloudflare Pages encrypted variables, set:
   - `RSVP_WEBHOOK_URL`: the Apps Script deployment URL.
   - `RSVP_WEBHOOK_TOKEN`: the same token as Script Properties.

The API accepts only `Attending` or `Unable to attend`, and forwards the choice plus an ISO timestamp. The script appends `Submitted At` and `Response` to the first sheet. Keep the spreadsheet private; the web app should be the only writer. The endpoint is not live until configured and end-to-end tested.

## 4. Edit content
Open `/admin.html`, sign in, edit the JSON content and save. The KV binding is required for persistence. Gallery items currently use media URLs; direct uploads and a visual drag-and-drop editor are not included yet.

## Current limitations
- The guest page's RSVP buttons now call `/api/rsvp`, but they will report that storage is unavailable until the Apps Script URL and shared token are configured.
- The guest page does not yet render its text dynamically from the saved content API; the admin content API and editor are in place, but this final public-page binding remains to be built.
- Hosting, Cloudflare configuration, and Google Sheets integration have not been performed or tested from this repository.
- Keep `/admin.html` private; do not add it to guest navigation.
