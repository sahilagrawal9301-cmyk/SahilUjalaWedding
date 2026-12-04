# Cloudflare Pages setup

The application code is in GitHub. These steps create the hosted site and activate the admin and RSVP services. Deployment and integration are not considered complete until the checks at the end pass.

## 1. Create the Pages project
1. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `sahilagrawal9301-cmyk/SahilUjalaWedding` and branch `main`.
3. Framework preset: **None**. Leave the build command blank. Set build output directory to `.` (repository root).
4. Deploy. The guest invitation is at `/`; the private admin page is at `/admin.html`.

## 2. Configure admin login and content storage
In the Pages project settings, add these as encrypted environment variables:
- `ADMIN_PASSWORD`: a strong, unique shared password for Sahil and Ujala.
- `SESSION_SECRET`: a long, randomly generated secret (at least 32 random bytes).

Create a Cloudflare KV namespace and bind it under **Settings → Functions → KV namespace bindings**:
- Variable name: `CONTENT_KV`
- Namespace: for example, `sahil-ujala-content`

Configure production and preview environments deliberately; do not reuse a public or committed secret. Redeploy after configuration. Admin sessions use signed, HTTP-only, Secure, SameSite cookies with an eight-hour expiry.

## 3. Connect RSVP to Google Sheets
1. Create a Google Sheet. Keep it private.
2. Create a Google Apps Script project and paste in `google-apps-script/Code.gs`.
3. In **Project Settings → Script Properties**, set:
   - `RSVP_SPREADSHEET_ID`: the spreadsheet ID.
   - `RSVP_WEBHOOK_TOKEN`: a long random shared token.
4. Deploy the Apps Script as a web app, executing as you. Set access so the public invitation endpoint can invoke it; understand that this makes the web-app endpoint publicly callable, so the shared token check in the script is essential.
5. In Cloudflare Pages encrypted environment variables, set:
   - `RSVP_WEBHOOK_URL`: the Apps Script deployment URL.
   - `RSVP_WEBHOOK_TOKEN`: the exact same token as the Script Property.

The API accepts only `Attending` or `Unable to attend` and forwards the choice plus an ISO timestamp. The script appends `Submitted At` and `Response` to the first sheet. Test both choices and verify the corresponding rows appear before sharing the invitation.

## 4. Edit the invitation
Open `/admin.html` and sign in. The visual editor manages:
- Couple names, family names, dates, welcome message and Our Story
- Adding, removing and reordering events
- Venue, location and map URL
- Gallery image/video links and captions
- Optional music URL
- RSVP section visibility

Save changes to publish them to the guest page. A KV binding is required. Gallery and audio fields accept public HTTPS URLs only; direct file uploads are not included. Video entries should point to browser-playable video files, not ordinary watch-page URLs. Audio playback is attempted after the guest presses the Enter button and may still be restricted by browser/device settings.

## 5. Deployment verification checklist
- Open the guest URL on mobile and desktop; confirm the page loads without console errors.
- Open `/api/content`; it should return the default or saved public content (never secrets).
- Sign in at `/admin.html`, change a harmless test field, save, reload, and verify the guest page reflects it.
- Sign out and confirm the editor is hidden until signing in again.
- Submit each RSVP choice and verify exactly one timestamped row is appended to the private Sheet.
- Restore any test content before distributing the invitation.

## Security and limitations
- Never commit `ADMIN_PASSWORD`, `SESSION_SECRET`, `RSVP_WEBHOOK_TOKEN`, webhook URLs containing credentials, or spreadsheet IDs.
- The RSVP design intentionally collects no guest name or guest count, so responses are anonymous.
- The admin page is not linked from guest navigation, but its URL is not secret; security depends on server-side authentication and properly configured secrets.
- The application code is not live until Cloudflare Pages is deployed and configuration is complete. No successful end-to-end test is claimed yet.
