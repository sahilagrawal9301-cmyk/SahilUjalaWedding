# Sahil & Ujala — Wedding Invitation

A mobile-first wedding invitation website for Sahil Agrawal and Ujala Bansal.

## Wedding details
- Dates: 10–11 February 2027
- Venue: Hotel Siddhartha Vilasa, Bhairahawa, Nepal
- Hashtag: #FromTrekToUS

## Design
Blush pink (#F8EEE9), rose gold (#B89559), ivory (#FFFAF5), and dusty rose (#8D5C60), with a balanced royal-elegant style.

## Guest experience currently in the code
- Cinematic welcome / entry screen
- Live countdown to the first function
- Welcome message, family names and Our Story loaded from the content API
- Event list rendered from saved content
- Venue name, location and editable Google Maps link
- Anonymous Attending / Unable to attend RSVP submission endpoint
- WhatsApp/native sharing and print-to-PDF
- Optional image/video gallery from public HTTPS media URLs
- Optional audio player, with playback attempted after the guest taps Enter

## Admin and backend currently in the code
- Private admin login at `/admin.html`
- Signed, HTTP-only session cookie
- Visual editor for couple/family details, welcome message, story, events, venue, gallery URLs, music URL and RSVP visibility
- Content API with Cloudflare KV persistence
- RSVP API and Google Apps Script starter for appending choice + timestamp to a Google Sheet

The admin editor accepts public media URLs; direct file uploads are not implemented. Video gallery entries should be direct video-file URLs supported by the guest's browser. Audio playback depends on browser permissions and a compatible direct audio URL.

## Deployment and verification status
The application code is committed, but this repository has **not yet been deployed or end-to-end tested**. Cloudflare Pages project setup, KV binding, encrypted environment variables, Google Apps Script deployment and Google Sheet connection still require configuration. Until those steps are completed, the live admin save and RSVP storage features will not work.

See [CLOUDFLARE_SETUP.md](CLOUDFLARE_SETUP.md) for deployment instructions. Never commit passwords, session secrets, webhook tokens, or private spreadsheet details.
