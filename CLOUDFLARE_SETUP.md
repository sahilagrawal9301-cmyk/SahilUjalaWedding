# Cloudflare Pages setup

## 1. Deploy the site
1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `sahilagrawal9301-cmyk/SahilUjalaWedding` and the `main` branch.
3. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (repository root).
4. Deploy. The public invitation is `/`; the private admin screen is `/admin.html`.

## 2. Configure admin access
In the Pages project, open **Settings → Variables and Secrets → Add**:
- `ADMIN_PASSWORD`: a strong, unique shared password for Sahil and Ujala.
- `SESSION_SECRET`: a long random secret (at least 32 random bytes).

Add a KV namespace under **Settings → Functions → KV namespace bindings**:
- Variable name: `CONTENT_KV`
- Namespace: create a new namespace, e.g. `sahil-ujala-content`.

Redeploy after configuring bindings/secrets. Admin sessions are signed, HTTP-only, Secure, SameSite cookies with an eight-hour expiry. The password and signing secret must never be committed to Git.

## 3. RSVP → Google Sheets
The API accepts only `Attending` or `Unable to attend` and forwards the choice plus an ISO timestamp to `RSVP_WEBHOOK_URL`. Create a Google Apps Script web app that accepts JSON POSTs and appends the values to a spreadsheet, then set its deployment URL as the encrypted `RSVP_WEBHOOK_URL` secret. Keep the Apps Script deployment access and spreadsheet sharing settings appropriately restricted. The endpoint is not live until this variable is configured and tested.

Suggested sheet columns: `Submitted At`, `Response`.

## 4. Content editing
Open `/admin.html`, sign in, edit the JSON content and save. A KV binding is required for persistence. Gallery items are URL-based at this stage; direct media uploads and a visual drag-and-drop editor are not included yet.

## Current limitations
- The existing public `index.html` is still a static prototype; it does not yet read the saved content API or submit RSVP choices to it.
- Do not announce that RSVP is saving to Sheets until the Apps Script URL is configured and an end-to-end test succeeds.
- Do not publish the admin URL as a guest navigation link.
