# Sahil & Ujala — Wedding website project status
Updated: 31 December 2026. Repository: https://github.com/sahilagrawal9301-cmyk/SahilUjalaWedding

## CURRENT WEBSITE SNAPSHOT — 31 December 2026 (read this first)

**Status:** This is the consolidated description of the latest source on `main` (verified at commit `82f42feca37c146e1e2d3064c2483b4cd9a25efa` before this documentation-only update). The snapshot also includes the later scroll-synchronized music change delivered together with this documentation update. The long history below contains earlier prototypes and superseded decisions; use this snapshot and current implementation as authoritative. The user considers the three guest invitation variants complete apart from incremental refinements and device/deployment retests. Do not restart the original questionnaire or redesign approved sections.

### Current links and implementation
- Combined/main: https://sahilujalawedding.pages.dev/
- Groom: https://sahilujalawedding.pages.dev/?side=groom
- Bride: https://sahilujalawedding.pages.dev/?side=bride
- These are three variants of the same Cloudflare Pages deployment, not three independent codebases. Shared `index.html` controls all visual scenes, audio, animations and device fixes. `functions/_middleware.js` transforms names, family order, final-page hosts, sharing text and thumbnail metadata for each variant. Preserve variant-specific behavior when changing shared text or source anchors.
- Original US logo, blush/ivory/gold royal styling, Cinzel/Cormorant Garamond/Great Vibes typography, #FromTrekToUS, mobile-first portrait artwork, and responsive desktop presentation remain approved. No RSVP, travel/accommodation section or guest contact section. Do not restore removed features.

### Guest experience in the latest implementation
| Sequence | What the guest sees / how it behaves |
|---|---|
| 1. Experience gate | SAHIL & UJALA (bride side UJALA & SAHIL), “Every forever begins with a beautiful moment”, “A journey of love”, “A celebration of togetherness”, “Come, be a part of ours”, Begin the Experience button, Click here hint and hashtag. Trusted tap starts audio and animation; fresh load requires tap. |
| 2. Royal entrance | Approved palace door artwork, male avatar in ivory sherwani and royal safa and female avatar in blush lehenga greeting with Namaste, bow and entry sequence; palace reveal. Desktop/portrait architecture assets and transparent avatar media are shared across variants. |
| 3. Lord Ganesha | Full-screen independently sized royal devotional artwork with ॥ श्री गणेशाय नमः ॥ and “With the divine blessings of Lord Ganesha, we begin this sacred celebration” (no terminal full stop). New `assets/ganesha-desktop-v3.webp` (1672×941) and `assets/ganesha-mobile-v3.webp` (941×1672) correct the baked-in period; original v2 assets retained. Idol, lettering, composition and 3-second fade preserved. |
| 4. Wedding cover | Palace background, original US logo, “With the blessings of the Almighty and our elders”, main wording “We, Sahil and Ujala” / “Invite you to celebrate our wedding”; bride and groom only: “We invite you to celebrate the wedding of our beloved” above the respective couple names (Sahil & Ujala / Ujala & Sahil), February 2027 calendar highlighting the wedding dates, hashtag. No Unlock Our Forever button; auto-entry 5s after cover hashtag is fully visible. |
| 5. Welcome & family | Palace courtyard, “Two hearts — One beautiful journey”, three-line welcome poetry and invitation sentence. Mobile intentionally has a welcome stop and a combined family stop (5s each). Bride side leads with bride's family. Both sides' full family details remain present on this page in ALL versions. |
| 6. Countdown | Royal sunset terrace, ornate clock, golden particles, live Nepal-time clock hands and dynamic days/hours/minutes/seconds to 10 February 2027 10 AM Nepal time; “Every passing second brings us closer to forever”. Mobile one 5s countdown stop; dedicated portrait artwork. |
| 7. Our Story | “Our Story”, “A journey to forever”, central muted 20s portrait reel (`assets/story-couple.mp4?v=b75e61f3`) and eight original photos in two sets of four: Pic1–4 for first ten seconds and Pic5–8 after 10s. Photos/reel reveal together; video preloads during countdown. Website waits for playback and scrolls onward when finished. Original written story remains deliberately hidden in HTML/API; do not expose it or treat its full stops as visible text. |
| 8. Celebrations | Five static illustrated event scenes, each 5s (including Mayra, Ring Ceremony & Sangeet Night, Haldi Carnival, Varmala & Reception and Phera). No extra playback tabs/dots/controls. Final mobile Haldi and Sangeet artwork with baked titles uses `celebration-haldi-final-mobile.webp` and `celebration-sangeet-final-mobile.webp`; fallback/desktop assets unchanged. |
| 9. Venue | “The Wedding Destination”, Hotel Siddhartha Vilasa, Bhairahawa, Nepal, dates and Get Directions. Five venue photos in white mosaic, simultaneous 0–2s fade-in, details begin at 3s and final 1.8s hold (no added audio wait); Google Maps link. No separate couple picture in mosaic. |
| 10. Forever | “Forever starts here” (no full stop), With love, couple names (bride variant reverses), both sets of parents (bride variant bride-first), hashtag, walking avatars. No final avatar fade or hide; retains final frame until transition. Walking clip approximately 8s. |
| 11. Final invitation | “We Await Your Gracious Presence”, invitation sentence, family-specific sign-off/hosts, Share Invitation, Save as PDF, Replay Invitation and repeated destination/date/directions. Main retains both family columns. See exact variant rules below. |

Guest tour scrolls automatically, pauses on manual navigation/touch and resumes from current viewport after 3 seconds of inactivity. Manual story/venue media starts after 180ms of settling. Reduced-motion preference disables guided animation. Replay bypasses the initial Begin the Experience screen, resets media/scene state and returns to the royal avatar welcome. Optional API gallery exists but default is empty (Our Memories hidden). Guest copy is read from fallback HTML and, where available, `/api/content`; custom stored content may supersede fallback values.

### Confirmed wedding details and current text
- Sahil Agrawal: son of Deepak Agrawal & Rashmi Agrawal; grandson of Late Ram Bilas Agrawal & Gayatri Devi Agrawal.
- Ujala Bhojania: daughter of Shyam Sundar Bhojania & Priti Bhojania; granddaughter of Late Biharilal Bhojania & Late Geeta Devi Bhojania.
- Wedding: 10–11 February 2027, Hotel Siddhartha Vilasa, Bhairahawa, Nepal. All event times are Nepal local time.
| Date | Time | Event |
|---|---|---|
| 10 Feb 2027 | 10 AM | Mayra |
| 10 Feb 2027 | 6 PM | Ring Ceremony & Sangeet Night |
| 11 Feb 2027 | 10 AM | Haldi Carnival |
| 11 Feb 2027 | 6 PM | Varmala & Reception |
| 12 Feb 2027 (internal; omit date on guest slide) | 1 AM | Phera |

Welcome poetry (no full stops):
- Two souls, brought together by destiny
- Two families, united by love
- A thousand little moments, leading to one beautiful forever
- With hearts full of joy, we invite you to celebrate this special beginning with us

Final invitation sentence: “As we embark on this beautiful journey of togetherness, we invite you to grace our celebrations with your presence and shower us with your love and blessings”

### Variant-specific final page
| | Combined | Groom | Bride |
|---|---|---|---|
| Couple ordering in opening/cover/intro/Forever | Sahil & Ujala | Sahil & Ujala | Ujala & Sahil |
| Final-page primary name | Sahil & Ujala | Gayatri Devi Agrawal | Sitaram Bhojania |
| Groom family list | Deepak & Rashmi Agrawal; Bharat & Sudha Agrawal; Prakash & Anju Agrawal | Bharat & Sudha Agrawal; Prakash & Anju Agrawal | None |
| Bride family list | Shyam Sundar & Priti Bhojania; Sitaram & Lalita Devi Bhojania | None | Sitaram & Lalita Devi Bhojania |
| Final family footer | The Kadambiya & Bhojania Families | The Kadambiya Family | The Bhojania Family |

### Current WhatsApp invitation messages
Shared opening:
```text
Two hearts
Two families
One beautiful forever ❤️
```
Combined body: “With immense joy and the blessings of the Almighty, we invite you and your family to join us in celebrating our wedding”
Groom body: “With immense joy and the blessings of the Almighty, we invite you and your family to celebrate the wedding of our beloved Sahil & Ujala”
Bride body: “With immense joy and the blessings of the Almighty, we invite you and your family to celebrate the wedding of our beloved Ujala & Sahil”
All versions then: “We look forward to your gracious presence and blessings”
Combined sign-off: With love, / Sahil & Ujala. Groom sign-off: With warm regards, / Deepak Agrawal / Rashmi Agrawal. Bride sign-off: With warm regards, / Shyam Sundar Bhojania / Priti Bhojania. Each slash indicates a new line in the actual message, not a literal slash or period. Each ends with #FromTrekToUS and its own invitation URL. The combined invitation is from the couple, NOT the families.
- Share Invitation uses a single text+URL payload for native share and WhatsApp fallback; direct-link sharing produces thumbnail only (user approved). Combined/groom use `assets/wedding-share-preview-groom-v3.jpg` (640×640, 55,991 bytes); bride uses `assets/wedding-share-preview-bride-v3.jpg` (640×640, 60,128 bytes) with bride-first OG/Twitter title and alt text. Compact HTML for explicit WhatsApp/Facebook preview crawlers; normal browsers receive full invitation; `view=full` bypass; user-agent cache separation and immutable versioned JPEGs. WhatsApp caching/preview latency is externally controlled.
- Save as PDF downloads the original 6-page `assets/wedding-invitation.pdf?v=c87cc866`. Do not assume this file was updated in recent web-only changes.

### Latest music design (all three websites)
| Chapter | Track / asset | Music behavior |
|---|---|---|
| Royal entrance and Ganesha | Aaj Sajeya — `assets/wedding-royal.mp3` | Starts after Begin the Experience or replay; from start of supplied asset. |
| Cover, Welcome, Countdown, Our Story | Ishq Hai — `assets/wedding-background.mp3` | Supplied track trimmed 37s; player starts at additional 3s offset into that asset. At logo reveal: original 2.5s equal-power crossfade from Aaj Sajeya, overlap intentional and unchanged. |
| Celebrations and Venue | Shubhaarambh — `assets/wedding-celebrations.mp3` | Supplied track trimmed 42.5s. Ishq Hai stays audible through Our Story; fades as the tour scrolls toward Celebrations and stops at the same scroll boundary where Shubhaarambh starts. NO overlap or intentional silent interval. |
| Forever and final invitation | Kudmayi — `assets/wedding-forever.mp3` | Supplied track trimmed first 10s. Shubhaarambh stays audible through Venue; fades during scrolling toward Forever and stops at the same boundary where Kudmayi starts. NO overlap or intentional silent interval. |

- Latest user correction: eliminate the silence between chapters. The preceding fixed 2s fade and guided wait are superseded. Both later transitions now use **scroll-position-synchronized outgoing fades**, with no fixed duration or early fade while the scene holds. Gain decreases as the next chapter top moves from the bottom of the viewport to the 45% viewport line; stop old audio and invoke next preloaded track in the same scroll update. Actual fade duration varies with scroll speed. No additional audio hold or timed silent wait. No concurrent audible vocals.
- Existing chapter boundary: section top reaches 45% of viewport. Both guided and manual scrolling share the same position-based fade; quick jumps stop old playback immediately before starting next. Scrolling back away from the boundary restores outgoing gain. Browser buffering and iOS programmatic volume restrictions may still affect perceived transition.
- Volume 45% when browser permits. Final page: hold for 3 seconds then fade linearly for 5 seconds, stop after 8 seconds. Opening overlap, final fade, existing source audio, shared speaker toggle, visibility pause/resume, autoplay gesture priming and replay reset preserved. Do not alter song files to change these timing settings.

### Latest corrections, tests and open verification
- 29 Dec: iPhone blue horizontal background behind both avatar videos corrected using packed side-by-side H.264 RGB/alpha (`avatar-motion-ios-alpha-v1.mp4`, `forever-walk-ios-alpha-v1.mp4`) and WebGL/Canvas2D reconstruction. Android/desktop retain original transparent WebM. User confirmed physical iPhone and Android testing passed. Combined version inherits all fixes.
- 29 Dec: combined invite sharing authored by Sahil and Ujala, not families. All three optimized previews and crawler HTML in parity.
- 31 Dec: removed English full stops in visible HTML text, WhatsApp messages, social descriptions and Ganesha alt description; dynamically published welcome/event/gallery copy normalized. Welcome heading uses em dash; WhatsApp opening three lines separate. Hidden Our Story text is intentionally unchanged; no technical URLs, filenames, code punctuation or Hindi shloka punctuation altered. Ganesha baked-in terminal period separately corrected in v3 artwork after user reported remaining period. Other raster artwork and downloadable PDF have not been comprehensively audited for embedded punctuation.
- 31 Dec: changed only two later music transitions from overlapping crossfades to sequential handoffs, initially 1.5s then 2s. User clarified that removing the silent gap is the goal. Latest implementation replaces the fixed pre-fade timer with positioning-based gain and immediate same-scroll-update switching. Mocked tests verified full outgoing gain during scene holds, audible outgoing music up to the boundary, synchronous invocation of new track, no audible overlap, unchanged opening crossfade, final fade and replay. All three rendered variants' JS syntax verified; physical audio/deployment retest pending.
- Snapshot verification: rendered all three variants using latest middleware and source. Confirmed correct family/host names, exact distinct share messages, preview image references and inline JavaScript syntax. This is source-level verification, NOT a live deployment or real-device visual/audio test. Cloudflare release status, latest Ganesha crop and music behavior on real iPhone/Android remain to be retested. Browser audio volume limitations may affect fades.
- No known user-requested feature work pending beyond their ongoing refinements. Do not claim actual Cloudflare deployment, website-device success or secure admin/KV configuration without verification. Admin/PDF personalization and domain options remain historical/deferred unless the user requests them. Existing website-use rights for supplied songs/assets must be ensured by user.

### Recent implementation commit references
- Full-stop cleanup: `6aee96b51e84f2b0a3396dc3676be3f5dde3d083`
- Ganesha artwork v3: `df16eb7b33760a0fc2a54266a3ae4ebcef9046a4`
- Sequential chapter music: `61c7fb7fe923c4789b14df98690c40425c1fd35d`
- Outgoing fade 2s: `82f42feca37c146e1e2d3064c2483b4cd9a25efa`

---

## Historical project log (earlier decisions may be superseded by the snapshot above)

## Continuation instructions
Read this file and current index.html before changing anything. Latest explicit user decisions override earlier questionnaire answers. Work one section at a time; preserve approved sections. Update this file after significant changes. Do not ask the original questionnaire again. Distinguish committed code from deployed/visually verified behavior.

## Wedding facts
- Groom: Sahil Agrawal, son of Deepak Agrawal & Rashmi Agrawal; grandson of Late Ram Bilas Agrawal & Gayatri Devi Agrawal (as in current site).
- Bride: Ujala Bhojania, daughter of Shyam Sundar Bhojania & Priti Bhojania; granddaughter of Late Biharilal Bhojania & Late Geeta Devi Bhojania. Groom always first.
- 10–11 February 2027, Hotel Siddhartha Vilasa, Bhairahawa, Nepal.
- 10 Feb 10 AM: Mayra; 6 PM: Ring Ceremony & Sangeet Night.
- 11 Feb 10 AM: Haldi Carnival; 6 PM: Varmala & Reception. Local Nepal time.
- Hashtag: #FromTrekToUS.
- Story: met on a group trek with mutual friends, became friends, realised feelings, started dating; approximately 4.5 years together by wedding.
- No travel/accommodation section; contact details deferred; photos supplied later.

## Original planning questionnaire (28 answers)
Question topics and selected meanings reconstructed from prior conversation summaries, not a verbatim transcript. All answer codes preserved.
| Q | Topic | Answer / requirement |
|---|---|---|
| 1 | Logo | User to supply original logo (now supplied). |
| 2 | Opening | A — royal palace gates; later curtains trial, final choice pending. |
| 3 | Welcome wording | B — Together with our families, we invite you to be part of our forever. |
| 4 | Music style | C — traditional + cinematic fusion, shehnai, piano, strings/orchestration. |
| 5 | Hashtag placement | C — opening and closing. |
| 6 | Countdown | C — royal clock style. |
| 7 | Event presentation | C — cinematic reveal. |
| 8 | Event illustrations | A — each event gets its own illustration. |
| 9 | Animation intensity | C — balanced. |
| 10 | Device priority | A — mobile-first. |
| 11 | Entry experience | C — cinematic intro with Enter button. |
| 12 | Music playback | A — automatic on entry (subject to browser restrictions). |
| 13 | Additional guest features | Nothing, only RSVP. |
| 14 | Invitation links | A — common link initially; family-specific links deferred. |
| 15 | Sharing | C — WhatsApp sharing, copy link, download/save PDF. |
| 16 | Gallery style | B — cinematic slideshow. |
| 17 | Gallery content | C — couple photos, pre-wedding memories, short videos. |
| 18 | Our Story | C — cinematic timeline with photos, captions and transitions. |
| 19 | Admin users | B — both Sahil and Ujala manage. |
| 20 | Admin editability | A — everything editable: photos/videos, events, story, welcome text, venue/map, music, RSVP, colours and text. |
| 21 | Domain preference | B — personalised domain, subject to free cost. |
| 22 | RSVP format | A — Attending / Unable to attend only. |
| 23 | Music source | C — royalty-free instrumental initially, replaceable in admin. |
| 24 | Admin login | B — one shared login for both. |
| 25 | Preferred domain | sahilwedsujala.com (only if free). |
| 26 | Budget | Free of cost; use free hosting/subdomain if custom domain costs money. |
| 27 | Admin URL | Separate private URL, authenticated. |
| 28 | RSVP storage | A — Google Sheets, response and timestamp; no name or guest count. |

## Approved design direction
Royal Indian/Rajasthani + cinematic experience, real photographs with cinematic effects. Blush palette replaces original maroon: blush #F8EEE9, rose gold #B89559, ivory #FFFAF5, dusty rose #8D5C60; balanced styling. Use separate background, logo, text and interactive elements, not flattened invitation artwork.
Front page: original wedding-logo.jpeg, palace-background.png, blessings line “With the blessings of the Almighty and our elders”, “We, Sahil and Ujala”, “Invite you to celebrate our wedding”, dates, Enter the celebration, hashtag. Great Vibes, Cormorant Garamond, Cinzel. Slow overlapping reveals, approximately 8.4 seconds (updated timing).
Interior: visually connected but distinct backgrounds; welcome courtyard approved for implementation; proposed ivory floral couple introduction, romantic garden story, subtle architectural celebrations, champagne ivory gallery, courtyard venue, blush floral RSVP. Remaining section backgrounds are proposals, not final approvals.

## Implementation status
- Front cover and original logo integrated; palace background uploaded.
- Inward ornate rosewood doors implemented then replaced with dusty rose silk-effect CSS curtains with champagne gold borders. Current curtains open sideways over 4.5 seconds; logo starts at 1.1s (ease-out; previously 2.8s); overlapping text/button reveals. Final door/curtain choice deferred.
- Latest welcome implementation: palace-courtyard.png, full-height responsive background, radial ivory readability overlay, subtle zoom/fade, staggered welcome/family/countdown reveal and premium fonts. User responded positively. Courtyard implementation commit 8d2e9156b9f3da23df851aa9116a6152b45700fd.
- Existing index.html contains navigation, welcome and family details, countdown, basic story text, event cards, conditional gallery, venue/map, two-option RSVP, footer/share/print, content API integration and optional audio. These are baseline implementations, not all final designs.
- Repository also contains admin.html, functions/, google-apps-script/, wrangler.toml, README.md, CLOUDFLARE_SETUP.md. Cloudflare deployment intended/used; verify live URL, deployment and backend configuration rather than assuming operational.
- No live browser verification performed by assistant for latest changes. User has uploaded courtyard asset; code references it. Google Fonts external dependency with fallbacks.

## To revisit later
1. Front-page opening: palace doors vs curtains; realistic appearance, colours, opening speed, fade and overlap with logo. Keep current curtains until decision.
2. Fine-tune welcome overlay, framing, mobile crop and animation if needed after live review.

## Next work
Current stage: interior welcome section implemented; refine/confirm welcome before moving to Our Story. Do not redesign front page without request.
- Finalise welcome layout and countdown royal clock styling.
- Build cinematic story timeline when photos supplied.
- Design individually illustrated cinematic event reveals.
- Build cinematic photo/video slideshow.
- Refine venue and RSVP visual sections.
- Verify sharing options, royalty-free music and playback, private authenticated admin, full editability, Google Sheets response storage, free deployment and mobile/desktop accessibility/performance. Do not expose secrets in repo. A private URL alone is not authentication.
- Family-specific links and contact details remain deferred.

## Key commits
- 2d50c3d626871c0e6660c362d8844ea4e03ce1c5 — initial door/reveal animation.
- 941ddc3b512f66c229c0d13e3cfc92d4051809ab — ornate inward doors.
- b1a634f89df37a006600df4c92ae4ac66aa6a7a8 — slower overlapping reveal and fonts.
- adfbf8aa5183f7da3eb917e69fb9c8969b514021 — curtains.
- 8d2e9156b9f3da23df851aa9116a6152b45700fd — courtyard welcome.

- 49fb0a2597202b253baa51b7ed8f1b49e7734742 — earlier logo reveal (1.1s after page start, 0.6s after curtains begin); other timings unchanged at that commit. Pending live review.

- 14b109bdc889e1f6e81aa54b44f0171e3fc6c3b2 — accelerated overlapping front-cover text: blessings 2.0s, names 2.9s, invitation 3.8s, date/rule 4.7s, button/hashtag 5.6s; complete 8.4s. Curtain and logo timing unchanged. Pending live review.

## Couple photographs — 4 December 2026
All eight photos verified and visually reviewed: photos/Pic1.jpeg through photos/Pic8.jpeg. Pic7 is portrait; others landscape. Proposed allocation (not yet approved or implemented): Pic7 boat ride in gold arch frame between welcome message and family introduction; Pic1 outdoor white outfits, Pic2 picnic, Pic3 playful cafe and Pic5 cafe conversation for Our Story (illustrative, not documentary evidence of specific milestones); Pic4 outdoor laughter and Pic8 garden embrace for gallery; Pic6 black outfits hand kiss for closing. All eight may feature in slideshow. Await layout approval. No website code changed.

- Pic7 welcome portrait approved and implemented in 59673c1b011e2bca74924bf48d69c3786cf4a57c. Antique gold arch, original 2:3 image, responsive sizing, scroll-triggered fade/rise, reduced-motion support. Other photo allocations remain proposals. Pending live visual review.

- Reverted Pic7 welcome portrait at user request in d4a50f02dd1b3882dfac79af7d3fcdcee312b273. Placement felt odd; original courtyard welcome restored. All eight photo files retained. TO REVISIT: decide couple photo placement and framing later; do not implement proposed allocations until approved.

## Front cover background refinement — 4 December 2026
- User approved revised palace artwork with both embedded wooden half-doors removed and surrounding architecture reconstructed. Preserve existing curtain animation, logo, text, reveal timings and interior background.
- Approved image generated; replacement of palace-background.png in repository pending manual binary upload and live verification.

- Replacement uploaded in commit 8a5b1367a3067cbe4b209b114b9d2f6df379510b; current repository PNG fetched and visually verified door-free. Live deployment/browser cache verification pending. No HTML or animation changes.

## Front cover typography — 4 December 2026
- Increased responsive front-page font sizes: blessings 20–28px, names 42–72px, invitation 14–18px, date 26–38px, entry button 12–16px, hashtag 23px. Widened cover text container to accommodate larger type. Existing fonts, logo, background, animation timing and interior unchanged. Commit 351aed022340f24a67c58342c47b09a7411655f1. Pending live desktop/mobile visual review.

## Bride family details correction — 4 December 2026
- Updated bride and parents surname to Bhojania; added Granddaughter of Late Biharilal Bhojania & Late Geeta Devi Bhojania beneath parents, matching groom styling. Updated static welcome, API defaults and legacy saved values, and editable admin field. Front cover unchanged. Live deployment verification pending.

- Added Late before both bride grandparents’ names per user request; updated cover interior, API defaults/legacy values and admin fallback. Live verification pending.

- Corrected bride’s father’s name to Shyam Sundar Bhojania in welcome and API, including legacy saved values. Live verification pending.

## RSVP removed — 4 December 2026
- User superseded earlier RSVP choices: removed entire guest RSVP section, navigation link, styles and submission handler; removed admin RSVP toggle and disabled content flag. Existing backend endpoint and historical responses retained, not exposed on invitation. Venue and footer unchanged. Live deployment verification pending.

## Opening redesign — 5 December 2026
- Approved Design 1: Floral Inlay Royal Door, dark wood with gold floral inlay, scalloped arch, lanterns and blush flowers. Supersedes curtain design once implemented.
- Target ~5 seconds: closed doors, male and female avatars perform Namaste and bow, straighten and turn, each opens one door, move aside to reveal existing palace background and logo. Avatar designs and animation assets pending approval; current live opening unchanged.

- Approved avatar style C: semi-realistic royal hosts; male ivory sherwani and royal safa, female blush pink lehenga with golden embroidery. Concept artwork and motion implementation pending; existing website unchanged.

- Final combined opening artwork approved: both semi-realistic avatars standing immediately next to each other at center, male left and female right, in Namaste before floral inlay doors. Approved static visual only; animation assets and website integration still pending.

## Royal opening implementation status — 5 December 2026
- User approved proceeding with coded HTML/CSS/JavaScript animation, not a GIF/video as final implementation. Target approximately 5 seconds, once on page load, responsive mobile/desktop; preserve existing palace background, logo, invitation text and interior.
- Approved static artwork: Design 1 floral inlay doors, semi-realistic male ivory sherwani and royal safa, female blush pink lehenga with gold embroidery, standing next to each other at center (male left). Sequence: Namaste, bow, straighten, turn toward doors, open one leaf each, step aside, reveal existing invitation.
- Generated initial 16-frame animation preview and subsequent transparent pose-sheet concept. Neither is approved as final animation asset; doors and avatars remain combined in the pose sheet. Independent door panels and character poses still need preparation for the intended layered implementation.
- Inspected current index.html curtain markup and CSS. No animation implementation or asset upload has been committed yet; current live opening remains unchanged.
- Planned asset directory: assets/royal-opening/. GitHub connector writes UTF-8 text, so binary assets may require manual upload by user; provide exact filenames and instructions once ready. No user action required yet.
- Next: prepare separate assets, implement synchronized door transforms and character pose transitions, integrate with existing logo/text reveal, support reduced motion, test mobile/desktop and verify Cloudflare deployment. Do not treat generated previews as completed implementation.

- Interim browser-controlled pose sequence committed in index.html (d1ae6de). Loads opening.webp and pose-01.webp through pose-16.webp from assets/royal-opening/, plays once with requestAnimationFrame and crossfades into existing invitation at 5 seconds. Existing curtains remain fallback if assets missing or slow; reduced motion skips new animation. User must upload supplied extracted WebP assets. Combined low-resolution pose frames are interim, not independent rigged avatars/door panels; visual and deployment testing pending.

- Verified all 17 nonempty WebP files uploaded directly under assets/ (opening.webp and pose-01.webp through pose-16.webp). Updated index.html asset base to assets/ to match actual upload. No re-upload required. Live Cloudflare playback, timing and visual quality remain unverified.

## Seamless entrance redesign — stage 1
- User rejected standalone frame sequence as cheap/disconnected. Approved staged approach: seamless doors first, refine camera/logo, then avatars.
- Removed frame playback and curtain markup from active opening; added independent inline SVG floral-inlay door leaves with CSS 3D hinge rotations directly over existing palace background and invitation. Logo starts at 2.7s while doors open; gates finish at 5s; staggered text follows. Reduced-motion support retained. No new binary assets required. Existing uploaded pose assets retained but unused.
- Commit fcdc04c. SVG door artwork is a provisional vector interpretation, not the exact approved photorealistic door. Avatars intentionally omitted at this stage. Live desktop/mobile verification and visual refinement pending.

- User requested full original Design 1 architecture including flooring and side decorations. Prepared three masked WebP layers from original collage top-left tile, excluding caption: royal-entrance-frame.webp, royal-entrance-left.webp, royal-entrance-right.webp. Added asset-driven architecture with hinged doors and camera pass into existing invitation; SVG fallback retained. User upload to assets/ pending. Original crop resolution 504×430, approximate arch mask; responsive cropping, alignment, loading and live visual quality not yet tested. Avatars deferred.

- Verified all three Design 1 architecture WebP assets uploaded at expected assets/ paths. No path correction needed. Live deployment and visual alignment remain unverified.

- User reported initial palace entrance too zoomed/cropped, losing floor. Changed architecture sizing from cover (max) to contain (min) to preserve full original artwork at start across aspect ratios; added blurred matching surround for unused viewport space, fading during entrance. Existing hinge and invitation timing retained. Live framing and surround transition pending user verification.

- User approved extending stationary architecture to fill empty sides. Replaced blurred surround with canvas-generated mirrored repeating outer 19% strips of existing entrance frame, attached to same camera scene; central doorway and floor framing unchanged. This is an interim procedural extension, not bespoke outpainted architecture; repetition/seams and live appearance need verification. No asset uploads required.

- User reported right extension still blurred and entrance too close. Reduced central artwork width to 80% of previous contain sizing, anchored lower to preserve floor, replaced generic left/right side classes with isolated side-west/side-east and removed redundant pseudo-element surrounds. Both canvas strips now span 300% of scene width. Solid matching background covers remaining vertical space; bespoke full-height architectural outpainting may still be needed. Live visual result unverified.

- User requested more visible floor and removal of blurred upper area. Raised scene center from 60% to 44% viewport height; added procedural vertical extensions from top and bottom artwork strips and disabled gate pseudo-element backgrounds. Extensions stretch edge texture, not genuine perspective-correct architectural outpainting; live appearance unverified. Further bespoke artwork may be necessary.

- User rejected procedural top/bottom extensions and selected wide composition option 2. Generated clean avatar-free 1672×941 palace image, prepared approximate polygon-masked frame and separate door leaves (royal-wide-frame.webp, royal-wide-left.webp, royal-wide-right.webp). Updated index.html to load new assets and removed procedural canvas extension rendering. New camera framing uses native artwork with center crop on portrait screens; SVG fallback if assets absent/slow. User upload pending; mask alignment, mobile framing, timing and live rendering not yet verified.

- Verified all three new wide palace assets at expected assets/ paths on main. No path changes needed. Live deployment, door alignment and mobile framing remain pending verification.

- User reported old default doors still visible. Confirmed inline SVG fallback and 2.2-second asset deadline remained in index.html. Removed SVG markup and deadline, preloaded three wide assets, synchronized reveal on successful load; on image error skip entrance rather than display rejected doors. Live deployment and playback not yet verified.

## Approved palace and avatar synchronization requirements
- User confirmed current wide palace entrance looks perfect after removal of SVG fallback. Preserve approved architecture, framing, native flooring and original logo.
- Avatars: groom left in ivory sherwani and royal safa, bride right in blush pink gold-embroidered lehenga. Greet together, bow, turn, reach handles, push doors inward and walk along with them into palace, then gradually fade. No sideways exit.
- User explicitly requires high-resolution artwork and precise synchronization of door opening and camera focus. Use one master animation clock; proposed timing (seconds): greet/bow 0–1.5, turn/reach 1.5–2.5, inward hinges 2.5–4.5, walking 2.5–4.8, camera advance 3.2–5.6, avatar fade 4.5–5.5, original logo 5–6.2, invitation text from 5.3. Timing may be refined after visual testing.
- Storyboard is a choreography reference only, not a playback asset. Independent high-resolution transparent poses or rigged characters still required. Avatar implementation and live synchronization testing pending; index.html unchanged at this checkpoint.

- User requested shorter logo-to-text delay in upcoming synchronized avatar timeline: logo starts at 5.0s, invitation text starts at 5.3s (previously 5.8s), overlapping logo reveal. Other choreography unchanged. Implementation pending.

- Applied shorter reveal intervals to current avatar-free website: logo 2.7s, blessings 3.0s, names 3.3s, message 3.6s, date 3.9s, button/hashtag 4.2s. Door and camera timings unchanged. Future avatar master timeline remains separately planned; Cloudflare deployment and live appearance unverified.

- User reported missing Enter button and dark empty interval after doors open. Confirmed legacy visibility:hidden and opaque brown gate backing. Restored button visibility with timed reveal, removed opaque backing during active opening, preloaded and awaited invitation background alongside door assets. Existing door/camera choreography retained. Live verification pending.

- Added optional transparent avatar-motion.webm playback layer inside wide architecture, with avatar-specific door/camera/reveal timings and fallback to approved door-only animation when asset unavailable or playback rejected. Asset contract: transparent VP9 WebM, 1672:941 canvas or higher same ratio, 5.6 seconds, greeting/bow/turn/reach then inward push/walk/fade; no background, no doors, no text. Actual video asset not created or uploaded; browser alpha support, alignment, timing and live deployment remain unverified. Optional asset load timeout 1.5s. This is integration scaffolding, not completed avatar animation.

- Verified user-uploaded assets/avatar-motion.webm (11,452,299 bytes, blob 650f27bf). Canva green-screen test converted to VP9 alpha WebM, reported 6.57 seconds, 1920×1080, 30 fps. Updated index.html (0f42f025) to normalize video playback to 5.6-second entrance clock, extend optional loading timeout to 8 seconds and version asset URL. Approved palace artwork and door-only fallback retained. This is a provisional playback test: actual hand alignment, character scale, cropped lower bodies, alpha rendering, buffering and live desktop/mobile deployment not verified. No claim of precise synchronization; refine after live visual review.

- User reported translucent avatars and unrealistic distance from doors. Verified corrected chroma-key video assets/avatar-motion-corrected.webm (3,796,895 bytes, blob f6327c7d). Switched index.html to corrected asset and reduced video canvas width to 32% of architecture, horizontally centered with lower edge at 64.65% of scene height (door threshold). Commit 14689fed. Original palace, hinge/camera timing, logo/text and fallback preserved. Placement is provisional; cropped lower bodies, actual opacity, hand alignment, perspective and live playback require visual verification. Original video retained for rollback.

- Verified new blue-screen full-body avatar asset assets/avatar-motion-fullbody.webm (2,994,273 bytes, blob 47fe967e). Reviewed extracted source frames: full bodies visible, turn and walk present, pushing gesture approximate. Integrated in index.html commit 1e4d65e: video canvas width 36%, lower edge 66% of architecture, centered; estimated initial feet at threshold around 64.6%. Hinges start 2.7s and run 1.8s; separate CSS avatar fade 4.8–5.5s; playback normalized to 5.6s. Approved palace artwork, camera, logo/text and fallback retained. Placement and timing are estimates, not verified in live browser; exact hand contact, alpha across frames and mobile rendering pending user test. Previous assets retained.

- User liked full-body integration but reported pale brown screen at startup. Removed solid brown loading overlay and mount approved palace scene as soon as image assets resolve, holding closed doors and fixed camera while avatar buffers; hide avatar until playback starts. Commit fe6c8ec8. Existing choreography and reveal timings unchanged. Initial image download can still briefly expose underlying background on cold cache; live deployment and visual verification pending.

- User requested slower camera advance after avatars turn and doors open. Avatar-mode camera still starts at 3.2s but now finishes at 6.8s (3.6s glide versus 2.4s), with smoother easing; gate wrapper fade extended to 6.8s. Cover reveal delays shifted by 1.2s to retain overlap and 0.3s spacing. Avatar playback, fade, hinges and door-only fallback unchanged. Commit 8feff421. Live visual verification pending.

- User approved slower front entrance and moved to interior welcome. Selected A+C (royal elegance plus cinematic welcome). Implemented courtyard glide triggered on entry, staggered blessings/message and groom/ampersand/bride reveals, symmetrical antique-gold arched family panels on desktop and stacked groom-first mobile layout. Existing courtyard artwork, family text and admin IDs retained; no photos added, countdown unchanged, reduced-motion supported. index.html commit bd3b6b5. Front entrance frozen for now. Live desktop/mobile visual approval pending; next target royal countdown after welcome approval.

- Grandparents names adjusted to responsive single-line sizing (wrap allowed on very narrow screens), index commit cae103c. User approved countdown A+B immediately after family introduction. Implemented standalone ivory/blush countdown section, vector antique clock showing Nepal local time with moving hands, four live circular gold medallions, heading and romantic message. Target unchanged: 10 Feb 2027 10:00 Nepal (+05:45). Existing countdown IDs and audio controls retained, no assets required. Index commit e75b6a3. Mobile 2x2 below 361px; otherwise four across. Live visual verification pending. Next target Our Story after countdown approval.

- User rejected plain countdown circles, approved royal sunset terrace + ornate Jharokha concept. Generated and user uploaded three assets, verified tree: assets/countdown-background.png, countdown-frame.png, countdown-clock.png. Integrated all three, live Nepal-time SVG clock hands over dial, dynamic numbers in ivory niches, four across desktop and 2x2 mobile, subtle scroll-triggered background glide. Index integration commit 2748f225 plus centering adjustment. Asset alpha and live positioning not independently verified; clock pivot and niche text placement estimated from generated images. Golden particles deferred. Existing entrance/family and countdown target unchanged. Await user visual approval.

- User approved custom countdown composition and requested floating golden particles only. Added 22 subtle CSS golden motes behind countdown content, slow upward drift and fade, starts on section entry, hidden for reduced-motion preference. No artwork, layout, clock or countdown timing changes. Live particle appearance pending verification.

- User reported golden particles not visible and requested no fade. Increased mote size to 4–7px, constant opacity .88, stronger gold glow, foreground pointer-transparent layer and continuous alternating drift without opacity keyframes or observer dependency. Reduced-motion preference still hides motes. Live visibility pending user confirmation; other countdown styling unchanged.

- Countdown approved. User chose royal storybook option B and automatic + manual controls, revised interval to 3 seconds. Implemented CSS royal book cover and responsive spread, 700ms page animation, pause/resume/replay, arrows and swipe, scroll-triggered autoplay, reduced-motion support, existing editable story paragraphs via observer. Provisional photos Pic1,2,3,5,8,6 illustrate story rather than documented milestones; placement pending approval. Custom background/cover/page artwork not yet generated or uploaded; CSS visual prototype uses blush/ivory/gold. Live testing pending.

- Storybook refinement: opening triggers at 60% book visibility, autoplay pauses offscreen, 1.4s page flip and opening/closing transitions, final chapter closes to back cover with Replay. Three-second reading hold between transitions (actual start-to-start ~4.4s). Live testing pending.

- User requested slower right-hand flip and six-second reading interval. Updated page-turn animation to 2s and reading hold to 6s (approximately 8s start-to-start); opening and closing remain 1.4s. No other design changes. Live verification pending.

- Storybook: reduced reading hold to 4s; retained 2s flip, replaced midpoint right-page content swap with outgoing cloned leaf rotating over incoming page, with gradual shading/opacity transition. Mobile overlay sized to outgoing text page. Opening/closing unchanged. Live visual verification pending.

- Synchronized storybook photo with page turn: retain old left photo during flip, show next photo on reverse of rotating leaf, commit new left photo when animation finishes; retain 4s hold and 2s flip. Live visual verification pending.

- User requested reverting the latest photo synchronization change. Restored index.html exactly to commit 69577ae62db4a5ec01f286cf0dd1d3c43c3a31c7 (4s reading hold, 2s overlapping page flip). Latest reverse-leaf photo change removed. Live verification pending.

- All four approved storybook PNG assets verified in assets/ and integrated: palace marble table/chairs background, front and back cover, open ivory spread. Dynamic photos/text over artwork, original logo over generated medallion, CSS clipping of cover backgrounds (not true alpha removal), continuous gold particles, responsive two-page layout. Existing 4s hold/2s flip and opening/closing preserved. Visual alignment, logo masking, mobile legibility and live animation require user testing.

- Final storybook cover now revealed via right-hand leaf rotation and matching cover arrival over 2s instead of whole-spread closing. Front cover still opens immediately at 60% book visibility, with 1.4s animation and no intentional hold. Four-second chapter hold unchanged. Live visual verification pending.

- Front cover automatic opening now waits 3 seconds after viewport arrival; chapter hold remains 4s and opening animation 1.4s. Live verification pending.

- Refined final cover transition to 2.6s overlapping right leaf sweep, open spread fade and back cover rotation; keep both layers mounted until transition completes, avoiding midpoint layout swap. Other timings unchanged. Live visual verification pending.

- Front cover opening now 2.6s with overlapping cover rotation and gradual first spread reveal, matching final transition duration and easing. First spread populated before reveal; 3s initial cover hold, 4s chapter hold and 2s regular flips unchanged. Live visual verification pending.

- User approved replacing storybook with Royal Cinematic Gallery (A+B with trekking narrative). Initial implementation uses existing palace courtyard background, gold arched photo frames, 0.9s crossfades, opening title, five story photo scenes, optional muted inline assets/story-couple.mp4 detected via metadata, closing title, viewport playback and manual controls. Story text admin source preserved. Storybook assets retained unused. New bespoke gallery artwork and couple video pending; live visual verification pending.

- Four approved cinematic gallery PNGs verified and integrated: story-gallery-background.png, story-gallery-frame.png (ivory/champagne gold), story-gallery-trek.png, story-gallery-ending.png. Trek artwork replaces first photo scene; ending uses baked text with accessible hidden copy; remaining photos/video use artwork frame with contained media. Existing crossfade and controls retained. Couple video not yet uploaded. Frame includes baked surroundings; CSS media alignment and mobile letterboxing require live review. Other sections unchanged.

- User approved Royal Walkthrough Art Exhibition and blank six-easel background, verified assets/story-exhibition-background.png. Replaced individual gallery slides with persistent exhibition plane, six perspective-mapped photos (provisional Pic1,2,3,5,8,6 alternating sides), animated camera zoom/origin, trek intro, overview, captions, optional central video, approved ending. 1.4s camera transition, 4s nominal reading hold, 3s intro, 3.5s overview. Video not uploaded. Photo cropping, perspective alignment, camera framing and mobile readability require live review; other sections unchanged.

- User corrected layout: exhibition itself must be the Our Story background, not a nested slideshow over previous palace. Full-width edge-to-edge exhibition stage, no outer palace background, border, shadow, padding or separate heading; controls overlay scene. Start/replay directly at exhibition overview rather than trek intro. Preserve six mapped photos, camera movement and ending. Live/mobile visual review pending.

- User requested no individual photo focus: corrected homography matrix first-column vertical scaling (100px source width), refined frame corners against actual artwork, removed individual click focus, continuous centered 18s zoom towards video screen with pause/resume. Video remains optional; ending follows walkthrough if absent. Live alignment and motion verification pending.

- User reported right three and rear-left misalignment. Corrected remaining homography denominator: horizontal component of vertical basis divides by source height 140, not width 100. Refined four frame corner sets and enforced exact source box dimensions without inherited borders/padding. Straight 18s camera unchanged. Live visual review pending.

- Exhibition opening caption Sahil & Ujala / A gallery of our memories now fades from 1.5s to 2s and stays hidden during the walkthrough. Other motion and alignment unchanged. Live review pending.

- User requested simple static exhibition: removed automatic camera movement and scene advancement, fixed plane at original scale, hid walkthrough controls. Six photos remain visible indefinitely, opening caption still fades after 2s. Central video can be manually played when uploaded. No automatic closing transition. Live review pending.

- Approved portrait mobile exhibition with front-facing frames; verified assets/story-exhibition-mobile.png. Added <=767px portrait media query, 928:1646 stage, six independent rectangular photo positions (same desktop photo ordering, front row at bottom), responsive resize/orientation recalculation. Desktop artwork and homography unchanged. Generated mobile artwork lacks baked video screen; transparent central placeholder becomes gold-bordered video when uploaded. Static layout and 2s caption fade preserved. Mobile visual review pending.

- Celebrations: user approved simple artistic single-event carousel (no avatars), five verified celebration PNGs, 5s cadence including .5s crossfade, date tabs, dots, arrows and pause/play. Added Phera 11 February 2027 11 PM Nepal time to guest fallback and API defaults; guest renderer also adds Phera for legacy stored four-event schedules. Desktop 16:9, mobile 4:5 center crop with readability overlay; portrait artwork may be needed after visual review. Manual navigation pauses autoplay; starts when visible; reduced-motion defaults paused. Existing sections preserved. Live visual review and persisted admin schedule verification pending.

- Mobile celebrations: user reported cropped side decorations and chose ceremony-specific portrait artwork matching desktop palettes. All five assets/celebration-{mayra,sangeet,haldi,reception,phera}-mobile.png verified in main. Portrait <=767px uses dedicated 4:5 artwork at 100% width/height without cover cropping; landscape/desktop artwork, timing, navigation and copy unchanged. Live mobile visual review pending.

- User confirmed revised mobile celebrations look good. Celebrations artwork and carousel design approved; preserve desktop and mobile layouts. Next proposed section: venue. Persisted admin schedule and final performance testing remain pending.

- User requested hands-free invitation after Enter, stationary screen during pending couple video and continuation after video ends, and removal of celebration date/play/pause/resume controls. Implemented guided one-pass smooth scrolling, welcome 6.5s, countdown 5s, exhibition 5.5s plus tall-section traversal, video autoplay muted when available and await ended/error, five celebrations 5s each, then optional memories, venue and footer. Removed all celebration controls. Manual scroll/keyboard cancels guided scrolling; reduced motion disables guided scroll. No video uploaded yet; playback path and live timing require testing. Existing artwork unchanged.

- Top navigation: removed Memories link and added Countdown immediately after Welcome. Existing sections and guided scrolling unchanged.

- Approved five mobile celebration avatar illustrations; all five assets/celebration-{mayra,sangeet,haldi,reception,phera}-avatar-mobile.png verified in repository. Mayra features relatives rather than the couple. Other four feature ceremony-specific couple illustrations. Integrated only portrait mobile breakpoint, retained original assets and desktop art. Mobile copy centered at 29% height with compact responsive type to avoid avatars. Existing guided scroll and five-second transitions unchanged. Await live mobile visual verification.

- User approved mobile celebration avatar result and explicitly prioritised mobile phones as the primary audience. Adopt mobile-first design, portrait readability, Android/iPhone compatibility and mobile loading/performance as primary acceptance criteria; desktop secondary, preserve approved desktop designs. Next proposed section: venue.

- Venue concept approved. Implemented mobile-first blush venue section with gold arched photo frame, hotel/location, wedding dates, approved tagline and directions button. Preserved venue admin IDs and guided scroll. Photo slot expects assets/venue-hotel.webp; hidden until genuine hotel photo is supplied. Live mobile verification pending. No generated hotel likeness used.

- User approved venue slideshow: three genuine hotel photos (dusk exterior, aerial, evening garden), 4 seconds each, soft crossfade, no controls. Implemented slideshow slots assets/venue-hotel-1.webp through venue-hotel-3.webp and guided tour waits for loaded slides. Actual photos not yet obtained: official gallery returned no readable content; image files and reuse permission remain pending. No fabricated hotel imagery. Live testing pending.

- Verified all five venue photos: assets/venue-1.jpg, venue-2.jpg, venue-3.jpg, venue-4.jpeg, venue-5.jpeg. Integrated in numeric order, 3 seconds each, 650ms crossfade, no controls. Guided tour waits for slideshow; bounded image loading wait and failed images skipped. Live mobile visual verification and photo reuse permission pending.

- User approved resumable auto-scroll: manual scroll/navigation pauses tour, resumes from current viewport after 5 seconds of inactivity (including touch momentum); stops at page bottom but re-arms when guest scrolls upward. Implemented generation-based cancellation, section detection, video end wait and slideshow cancellation. Reduced-motion preference still respected. Live mobile testing pending.

- User approved Phera portrait watercolor with family members showering rose petals. Verified assets/celebration-phera-petals-mobile.png and integrated for portrait mobile only. Use cover aligned bottom to preserve ceremony and avoid stretching the taller artwork in the existing 4:5 stage; previous Phera artwork retained. Other celebration art, timing and desktop unchanged. Live mobile crop and text placement need verification.

- Approved nighttime Varmala artwork with groom holding garland toward bride, family on both sides, wide sharp composition and open sky. Verified assets/celebration-reception-night-mobile.png and integrated portrait mobile only, bottom-aligned cover, ivory/gold text at 22% stage height. Previous artwork retained; desktop and other celebrations unchanged. Live mobile crop and contrast verification pending.

- User reported Phera and Varmala text overlapping couple, especially Varmala description. Mobile-only correction: top-align both tall images at natural aspect ratio to preserve upper negative space (lower stage may crop); Phera copy center raised to 18%; Varmala copy starts at 7% with compact responsive typography and spacing. Full text retained, desktop/other events unchanged. Live mobile crop and overlap verification pending.

- Mobile Phera and Varmala date lines overlapped upper decorations. Lowered entire copy blocks by 3 percentage points (Phera 18% to 21%, Varmala 7% to 10%); all other styling unchanged. Await live clearance verification above and below text.

- Lowered mobile Phera text block further from 21% to 25% at user request; Varmala and all other styling unchanged. Live clearance verification pending.

- Guided auto-scroll inactivity timeout reduced from 5 seconds to 3 seconds at user request. Existing manual interruption, momentum handling, section holds, video waiting, and slideshow timings unchanged. Live verification pending.

- Hard 3-second manual inactivity resume: skip remaining ordinary current-section hold and move to next section; resumed story skips initial hold but retains video handling, celebrations skip introductory delay but retain slide durations, venue retains slideshow. Subsequent sections use original timings. Live verification pending.

- User chose Option A: reuse existing artwork for mobile-first review of entrance, cover, welcome and countdown. Entrance first: portrait mobile architecture width 150svh instead of 177.68svh, matching blurred image surround to fill vertical margins, camera final scale 4.5 instead of 6, same avatar/door relative alignment and timings. Desktop unchanged. Live visual review required before proceeding to cover.

- Fixed mobile entrance top/bottom cover bleed: existing ready-state rules had hidden the blurred surround and forced transparent background. Override with opaque palace artwork background and visible blurred surround during loading and entrance animation; normal final fade retained. Desktop unchanged; live verification pending.

- Replaced failed blurred mobile landscape adaptation with approved avatar-free portrait palace. Verified three uploaded WebP assets: royal-mobile-frame (941x1672), left (236x697), right (237x697). Mobile doorway coordinates x235–707 y552–1249 measured from alpha mask. Portrait-only asset selection at page load, cover framing, independent door hinges, existing avatar video with mobile placement, 3.5x camera zoom, transparent doorway reveals front cover directly. Removed blurred surround. Desktop assets/timing unchanged. Live avatar sizing, door alignment and transition need verification; rotation during entrance not dynamically reloaded.

- User approved dedicated mobile royal entrance after live review. Freeze entrance; next mobile-first review is front invitation cover, preserving desktop.

- Mobile front cover: user chose dedicated portrait artwork (Option B), approved text-free palace arch and uploaded assets/palace-background-mobile.png. Verified asset and integrated portrait-only cover background, cover sizing without stretching, narrower centered content, logo sizing and compact typography/spacing. Mobile entrance waits for new cover asset. Existing logo, wording, reveal timing and desktop retained. Live mobile layout and transition verification pending.

- Front cover typography refinement: increased mobile invitation line sizes, changed cover date to Cinzel semibold on mobile and desktop, bold cover hashtag on both. Button wording options offered; existing wording retained pending selection. Live mobile text fit verification pending.

- User selected Unlock Our Forever for front cover entry button on both mobile and desktop. Date font options presented; Cinzel retained pending selection.

- User approved miniature February 2027 calendar replacing front cover date line on mobile and desktop. Monday-first grid, 10 Wednesday and 11 Thursday highlighted with animated rose heart outlines, accessible date label, responsive sizing. Mobile logo slightly reduced and spacing compacted to accommodate calendar. Unlock Our Forever retained. Calendar fixed to confirmed dates; live fit and animation verification pending.

- Increased contrast of February 10 and 11 on both cover layouts: opaque burgundy hearts, thicker gold outline, subtle shadow and larger bold ivory numerals. Calendar sizing and animations retained. Live contrast verification pending.

- Removed arrow from Unlock Our Forever on both layouts. Auto-entry after five continuous seconds of fully visible button in foreground, excluding royal-loading; manual click cancels timer and duplicate entry guarded. Reuses existing transition and guided tour. Browser autoplay may block audio on automatic entry; live timing verification pending.

- APPROVED pending background music implementation: attempt audible playback from the beginning of the royal entrance; if browser autoplay blocks it, retry on first guest tap/click anywhere, including Enter. Use one persistent looping audio player through entrance, automatic/manual entry, guided scrolling and all sections until page closes, subject to browser lifecycle restrictions. Provide a small floating mute/unmute control; respect manual mute. No extra mandatory interaction screen. Preserve five-second auto-entry. Music implementation deferred; no website code changed for this decision.

- Mobile portrait Welcome guided tour now holds opening/groom view 5 seconds, scrolls to center bride panel, holds 5 seconds, then proceeds to Countdown. Manual resume retains 3-second idle rule and advances to bride if not already there, otherwise Countdown. Desktop timing and design unchanged. Live viewport fit/timing pending verification.

- Mobile Welcome portrait courtyard artwork generated for review (proposed assets/palace-courtyard-mobile.png). Based on established royal blush/gold theme, not a verified direct adaptation of desktop image. Await approval/upload before integration; desktop and scrolling unchanged.

- User supplied original desktop courtyard reference. Generated revised portrait artwork directly referencing it, including central fountain, blush curtains, domes and floral arch. Supersedes previous proposed artwork; awaiting approval/upload as assets/palace-courtyard-mobile.png. No live design changes yet.

- Reference-matched mobile Welcome courtyard uploaded and verified at assets/palace-courtyard-mobile.png (2544253 bytes, blob 8d30a1c2e9f728ff4e8c128989b3eb5758801111). Integrated portrait-only <=767px with centered cover and media-specific preload. Existing readability overlay, family layout, glide animation, and five-second holds unchanged. Desktop original preserved. Live cropping/readability review pending.

- Mobile portrait countdown compacted with viewport-relative clock/frame sizes, reduced margins and padding, sticky nav height accounted for. Guided tour now stops once for five seconds and proceeds to story, no bottom/date-only stop. Existing clock and particle/glide animations retained. Desktop unchanged. Live fit on short screens pending; dedicated portrait background pending.

- Reference-matched portrait countdown sunset terrace uploaded and verified at assets/countdown-background-mobile.png (2475437 bytes, blob 3ff715266d037297c53805c845468ea671bd994d). Integrated for portrait <=767px only, centered cover. Existing compact countdown, five-second stop, clock hands, golden particles and background glide preserved. Desktop unchanged. Live fit and cropping pending review.

- Corrected four reported mobile scene alignment issues: clamp bride stop to Welcome bottom; measure viewport minus sticky nav; size Story, Celebrations and Venue to at least available scene height, constrain story artwork preserving aspect ratio, compact festivities and venue; align guided stops below nav and suppress secondary bottom/stage/video centering scrolls on mobile. Existing desktop behavior, art, slideshow timing preserved. Short viewport/large text and live alignment require testing; story may have side margins when aspect ratio requires.

- Closing footer: moved With love, between Forever starts here. and Sahil & Ujala; removed duplicate bottom sign-off. Applies to both layouts; sharing buttons and hashtag unchanged.

- Desktop venue images reported missing. Verified all five original assets and paths intact. Fixed potential hidden-container lazy-load dependency by eager loading five venue images and explicitly revealing figure/active image when slideshow finds loaded images. Both layouts benefit; no visual/timing changes. Root cause not confirmed in live browser; deployment retest pending.

- Approved cinematic Forever closing concept: sunset palace floral arch, groom left bride right walking away. Verified assets forever-background-mobile.png, forever-background-desktop.png, forever-walk.webm. Implemented responsive full-screen footer, staggered live text, functional existing share/print IDs, falling petals, one-shot muted transparent walking video on arrival (natural shrinking, holds last frame), reduced-motion and print fallback. Mobile and desktop placement provisional until live testing; WebM alpha browser compatibility and chroma edges unverified. Music remains pending. Earlier sections unchanged.

- Closing feedback: translucent avatars, no fade, no replay. Confirmed old alpha mask holes in source sample; regenerated opaque foreground WebM locally, awaiting manual replacement of assets/forever-walk.webm. Implemented final 1.5s video-time fade, hide on end, reset below 15% visibility and replay at 65%. Live verification pending.

- Replacement forever-walk.webm verified in main: 2476261 bytes, blob a1f3eac4c5a98c621e5fcdf0750ac060eb81d42e. Awaiting live opacity/fade/replay review.

- User requested Venue as final section. Moved Forever before Venue in markup and guided tour, retained its styling and buttons, allowed 9.5s farewell hold before advancing, removed final forced bottom scroll to preserve venue framing. Live verification pending.

- Farewell residual blue and knee translucency feedback: reprocessed original video with saturation-aware blue key, preserved opaque foreground and removed previous large hole-fill rule. Sample composite checked; replacement forever-walk.webm pending upload. Fade now frame-synchronized smoothstep over final 1.05s, cache-busting v=3. Full playback and edge verification pending.

- Refined farewell video replacement verified: 2641287 bytes, blob b444f275d1c1640e909b5413e05b74f1e1a90b00. Live blue-gap, knee-opacity and smooth fade review pending.

- Fixed Forever text flashing before reveal: hide copy children until forever-arrived, including replay reset; retain visible text for reduced motion and print. Timing unchanged; live verification pending.

- User approved restoring Forever Starts Here as final section after Venue. Updated markup and guided tour order; retained venue slideshow, farewell reveal/fade/replay, buttons and existing timings. Tour ends on Forever without forced extra scroll. Live verification pending.

- Venue redesigned as responsive full-screen five-photo mosaic, replacing framed slideshow. Photos reveal cumulatively at 2s intervals, then shade and venue copy reveal, followed by 5s hold. Desktop hero plus four tiles; mobile wide top plus four tiles. Existing venue IDs, directions, finale order retained; reduced-motion/print fallback. Live crop and timing verification pending.

- Venue mosaic base and dividers changed to pure white; first photo visible immediately once loaded, removed all-image loading gate. Remaining 2s reveal intervals unchanged. Live verification pending.

- Finale now repeats destination heading, hotel, location, dates and directions in a translucent ivory/gold panel after avatar ended; copies current venue values, resets on replay, fallback on playback error/reduced motion. Existing venue mosaic retained. Live responsive overlap/readability verification pending.

- Venue post-reveal hold reduced from 5s to 1s (800ms text fade plus 1000ms hold), then auto-scroll to Forever. All other timings unchanged. Live verification pending.

- Farewell video now preloads automatically as venue approaches (200px observer margin), rather than first requesting video at finale arrival. No forced seek on first play; reduced-motion preference respected. Existing text, fade and venue reveal timings retained. Mobile network/browser buffering and live verification pending.

- User confirmed mobile farewell avatar delay resolved after venue-stage video preloading. Mark playback-delay issue closed.

- Mobile welcome second stop now targets full couple-stack rather than bride alone; compact family panel spacing and reduced bottom whitespace to fit both complete family details within typical mobile viewport. First stop and 5s holds retained; desktop unchanged. Very short screens may still require manual scrolling; live verification pending.

- Added approved Option D welcome poem and closing invitation sentence; retained Almighty and elders eyebrow and existing heading. Legacy default welcome copy maps to new sentence, custom admin copy retained. Staggered italic poem reveal and compact mobile spacing; existing full-family second stop unchanged. Live verification pending.

- Mobile welcome now uses two viewport-height scenes: centered enlarged text-only introduction, then complete groom/bride family stack centered on second screen. Auto-scroll targets exact family scene top below sticky nav; both 5s holds retained. Desktop wrapper display:contents retains layout; short screens may overflow naturally instead of clipping. Live visual verification pending.

- Mobile family scene compacted vertical panel spacing, name line heights, ornament spacing and outline offsets, with dedicated short-screen rules and bottom breathing room to avoid clipping bride border. First welcome scene, desktop and scroll timing unchanged. User live verification pending.

- Previous fixed spacing did not resolve bride border cropping per user. Added mobile-only family-fit wrapper with measured natural height and adaptive scale, visualViewport-aware scene height, bottom safety reserve, recalculation before second scroll and on viewport/font changes. Desktop wrapper display:contents. Live device verification pending.

- Verified uploaded assets/story-couple.mp4 (11,642,770 bytes, blob 4813122e772905a21e4ce0a7e911acba0021afaf). Existing story exhibition integration targets this path. Live playback and portrait fitting review pending.

- User reported reel invisible and requested rectangular full-height video rather than photo-sized frame. Replaced metadata-probe-dependent miniature screen with direct portrait video element overlay, full stage height, object-fit contain, no cropping or decorative frame. Six-photo gallery shows first for 5.5s, then reel fades in; mobile fills portrait stage, desktop centered with gallery visible at sides. Preload starts near countdown; guided tour waits for playback completion, with fallback if play blocked. Live verification pending.

- Clarified story layout: six photographs remain visible throughout reel playback. Reel occupies central gap only, rectangular 9:16 uncropped; desktop width 23% of stage, mobile 43%, centered vertically near photo rows. Existing preload, 5.5s gallery introduction and playback hold unchanged. Live positioning verification pending.

- User approved central portrait reel layout with all six photographs continuously visible. Existing implementation verified in main; awaiting live visual review.

- User rejected deep palace exhibition and nonworking reel; approved A+C editorial/modern royal redesign. Replaced active story markup and old exhibition JS with flat ivory/champagne CSS background, thin gold photo borders, heading, six existing photos (three each side), rectangular 9:16 central reel, hashtag. Heading/photos reveal then reel starts at 4s; direct video src, preload near countdown, manual play/retry fallback, guided playback hold and viewport reset. Hidden admin-editable story text preserved. No new assets. Legacy unused styles retained; live mobile/desktop playback and layout verification pending.

- Approved romantic story replaces heading on actual reel playing event, with fixed shared header footprint and crossfade; initial title visible immediately. Reel fades into ivory/blush ornamental tile during final 0.5s to avoid black ending, replay supported. Removed extra 1.2s celebration entry wait and hid initial Mayra until timed slideshow starts, so each function has nominal 5s hold. Live verification pending.

- All six Our Story photos now fade in simultaneously over 2 seconds with gentle 4px rise; removed staggered per-photo delays. Immediate heading, 4s reel start and other timings unchanged. Live verification pending.

- Story reel now shares the six photos' simultaneous 2s fade and 4px rise, triggered in the same class update. Removed separate 4s playback delay; romantic copy still swaps on actual playing event, existing ending fade/replay and guided hold retained. Video readiness can still depend on buffering; live verification pending.

- User reported side cropping on top-left Pic1 and bottom-right Pic6. Applied targeted object-fit:contain with centered ivory matting on both mobile and desktop to retain full original photographs within existing frames, without altering the other four photographs or reel. If the resulting empty space is visually excessive, revisit individual landscape frames after live review. Live verification pending.

- User rejected matted portrait crops and requested circular photo composition. Removed visible romantic short story; original Our Story heading remains. Rebuilt grid with Pic1 above reel and Pic6 below in natural image ratios, Pic3/Pic8 left, Pic2/Pic5 right, central 9:16 reel. Synchronized reveal and playback retained. Responsive size caps added; live alignment verification pending.

- User reported reel not arriving with photos; all six photos and reel now share 3s fade and 4px rise. Reel preloads auto, starts playback before shared reveal; first presented frame callback (where supported) gates reveal with 5s maximum wait. Existing Pic7 used as fallback poster if buffering or autoplay fails. Removed independent video-slot visibility trigger and made video fill its explicitly sized portrait grid slot. Live synchronization still requires browser verification.

- Reel preparation now actively fetches the complete MP4 as Countdown approaches (existing 300px observer margin), attaches downloaded Blob to video and calls load() for decoding before Story. Uses one preparation promise, direct streaming fallback on failure or 3.5s arrival timeout, and existing first-frame gate/3s shared reveal. Slow connections/browser restrictions may still cause delay; live verification pending.

- At user's request, removed duplicate venue reminder panel after farewell avatars fade. Removed associated rendering/copying logic and print hook; preserved main Venue section, farewell text, buttons, avatar preload/playback/fade, and short-screen farewell spacing. User plans to propose a new ending idea later. Live verification pending.

- Removed Share Invitation and Save as PDF buttons from Forever at user's request, including their click listeners to avoid errors. All remaining finale elements and avatar animation retained. Live verification pending.

- User proposed new closing page after avatar fade. Implemented separate full-screen final-invitation scene within existing invitation URL, ivory/blush gold border, gracious presence message signed Sahil & Ujala and Agrawal & Bhojania families, Share Invitation, Save as PDF (browser print), Replay Invitation (reload original link), and synced venue details/Get Directions. Guided tour waits for avatar completion then transitions; manual/reduced-motion fallback scroll supported. Existing Forever scene retained. Live mobile/desktop, share/print/replay and transition verification pending.

- Closing page bottom venue details reported cropped. Compacted closing-only padding, typography, margins and buttons; added actual visual viewport minus navigation height calculation and measured panel zoom (minimum 0.78 to preserve readability). Recalculates on sync, resize and font readiness. Extremely short screens retain natural scrolling; print and previous scenes unchanged. Live device verification pending.

- User noticed only six of eight couple photos displayed and approved adding Pic4 and Pic7. Our Story orbit now has three photos per side (left Pic3/Pic4/Pic8; right Pic2/Pic7/Pic5), Pic1 above and Pic6 below central portrait reel. Side photos use contain to avoid cropping, compact responsive size caps and gaps; existing 3s synchronized reveal, preload and playback unchanged. Pic7 remains fallback poster. Live mobile/desktop visual verification pending.

- User found six side photos too small and approved two four-photo sets around uninterrupted central reel. Implemented fixed top/left/right/bottom frames, first Pic1/2/3/4 then Pic5/6/7/8 at video currentTime >= 10s with 0.85s crossfade, uncropped contain, larger side frames and compact gaps. Existing synchronized 3s entry fade and reel preload retained; replay/seek and scene reset synchronize photo set. Second set persists until reel ends (nominal target 20s); live duration and device layout verification pending.

- User confirmed the two-phase four-photo Our Story arrangement looks good. Mark composition visually approved by user; preserve unless requested. Remaining priorities: continuous background music (previously approved behavior), personalized family links, admin panel synchronization/authentication, sharing and printable PDF verification, final free URL and mobile-first end-to-end performance/compatibility checks. RSVP remains intentionally removed. Separate gallery/contact details deferred; do not add without approval.

- User approved adding Lord Ganesha devotional interstitial between royal entrance and logo, with heading ॥ श्री गणेशाय नमः ॥, idol and blessing “With the divine blessings of Lord Ganesha, we begin this sacred celebration.” Approved paired mobile/desktop artwork extracted into ganesha-mobile.webp and ganesha-desktop.webp; upload to assets/ pending. Index.html commit cb71b466c6d2eb33146ddd3e6129d779d3d399f2 integrates preloaded responsive image below existing gates, 0.7s hold after full gate reveal, then 3s fade, with cover/heart animation delays and automatic entry synchronized. Original approved artwork includes baked text; object-fit contain preserves complete image with ivory/gold surrounding space when aspect ratios differ. Missing/slow asset fallback retains original entrance; reduced-motion users skip animated interstitial. Live browser and upload verification pending.

- Verified both uploaded Ganesha WebP assets at expected paths: assets/ganesha-mobile.webp (blob 8553dfdf0285a15882b4364869eccc37c85af206) and assets/ganesha-desktop.webp (blob a5660225d016b621fe4acc4580e0c0092c0b0558). Both have WebP headers. No path changes needed. Live deployment, visual fit and fade/cover synchronization pending user review.

- User reported Ganesha artwork vertically cropped on both desktop (below idol knees) and mobile (below first text line). Changed overlay to explicit visible viewport height (100dvh with 100svh fallback), removed grid intrinsic sizing, absolutely positioned image with bounded dimensions and contain/center fit. Original WebP files retained (desktop 1085x1001; mobile 403x1001), timings unchanged. Ivory margins may remain due to aspect ratio mismatch. Live device verification pending.

- User reported side margins after Ganesha viewport correction; approved independently generated full-resolution replacement artwork for desktop (1672x941) and mobile (941x1672). Prepared optimized ganesha-desktop-v2.webp and ganesha-mobile-v2.webp; index.html commit 0cb395f9d4c5f5fd38a7d11e3d2f7b748438fa3a references new assets and uses cover on standard aspect ratios, contain on extreme/intermediate ratios to protect text and idol. Existing fade/timing unchanged. User upload to assets/ pending; live visual and crop verification pending.

- Verified both replacement Ganesha WebP files at expected paths: assets/ganesha-mobile-v2.webp (blob de8048333394b9aa5b242bac0d1304bdb3f771f2) and assets/ganesha-desktop-v2.webp (blob 6afe0952b3651796cd885ee036d00f8021369389). Current index.html references v2 files. No path changes needed. Live full-screen fit and transition verification pending.

- User confirmed the replacement full-screen Ganesha artwork now looks perfect. Mark devotional interstitial visual design approved; preserve both v2 artworks, viewport fitting and three-second fade unless explicitly requested. Next planned task: background music integration. Cross-device/browser regression testing remains part of final QA.

- Implemented persistent background audio player outside intro/invitation sections, looping, audible autoplay attempt, gesture retry, floating speaker toggle, user pause respected, default volume .45 where browser supports it, and existing admin musicUrl integration. Index commit a9481e9110dad8223ed049a5bd59e6bc5ea96882. Local default expects assets/wedding-background.mp3 with audio MIME type; no final music selected or uploaded yet. User to audition/approve licensed track. Live Android/iOS/WhatsApp playback, mute behavior, volume and looping tests pending; audible autoplay cannot be guaranteed due to browser policy.

- User selected original Ishq Hai (Mismatched Season 3) for background music, requested removal of first 37 seconds and gentle fade-in. User uploaded edited assets/wedding-background.mp3; verified GitHub blob 6d8bdd613312352e4886098acd67b33de08cdf0c and ID3 header, current index.html references correct path. Live audio MIME response, playback, mute, looping and autoplay fallback testing pending. Website-use rights must be confirmed before public distribution.

- 6 Dec 2026: User requested audio ON by default. Index commit 793bccd initializes local MP3 immediately rather than waiting for HEAD/MIME probe; floating toggle reflects enabled/muted preference and respects explicit mute even before playback begins. Existing autoplay attempt, gesture retries, looping and .45 volume retained. Live browser testing pending; audible autoplay remains subject to browser policy.

- 6 Dec 2026: User reported default-on icon without audible playback until toggled twice. Index commit f4f49f2 permits synchronous play retries during trusted gestures even with a pending request, reflects actual playback state, and makes a single speaker tap start paused audio. Default enabled preference, automatic entry, loop and volume preserved. Live browser verification pending; no-interaction audible autoplay remains browser-dependent.

- 6 Dec 2026: User approved mandatory introductory experience gate to address audible autoplay restrictions. Index commit 2ecfb36 adds responsive blush/ivory/gold screen with approved melody copy, Begin the Experience button and hashtag. Trusted button click requests audio synchronously, reveals intro, starts royal asset/animation sequence and existing five-second auto-entry watcher. Music controls hidden until entry; looping and mute behavior retained. Gate appears on refresh/replay. All four inline scripts passed JavaScript syntax parsing; live mobile/desktop playback and entrance visual regression remain unverified. Royal assets begin initialization after the tap, so network-dependent loading may delay the animation.

- 6 Dec 2026: User approved removal of redundant Unlock Our Forever cover button after adding experience gate. Index commit eac1a8f removes button and triggers existing automatic transition directly after the cover hashtag is fully visible for five seconds. Music and existing entrance flow retained. Inline JavaScript syntax validation passed; live visual/timing verification pending.

- 6 Dec 2026: User reported background audio continuing when switching tabs or navigating back. Index commit 476786d adds visibilitychange and pagehide/pageshow handling, pauses without seeking, guards asynchronous play while hidden, resumes on return subject to browser policy and respects manual mute. JavaScript syntax validation passed. Live browser verification pending; visual animation/timer synchronization across backgrounding has not been independently tested or modified.

- 6 Dec 2026: User approved four musical chapters and Shubhaarambh trimmed 42.5s for Celebrations; Ishq Hai remains Romance. Index commit 2f46890 implements two-player 2.5s crossfade, viewport-based Celebrations switching, preloading, shared mute, visibility/page lifecycle pause/resume, fallback to Ishq Hai for unfinished chapters and missing celebration asset. GitHub assets/wedding-celebrations.mp3 returned 404 before implementation; user must upload approved MP3 under that exact path. Inline script syntax passed; live crossfade, mobile browser playback/volume restrictions and transition lifecycle tests pending. Divine & Royal and Forever track selections pending; confirm music usage rights before distribution.

- 6 Dec 2026: Verified celebrations MP3 uploaded (blob 3bb70a3f66e3b3b7dad9e078f28d21ea29d08d81). User requested music stop five seconds after reaching final invitation. Interpreted as gradual fade-out to silence; index commit 5ecd04d adds final-page visibility detection, five-second volume reduction, stop latch, background pause/resume handling and explicit speaker restart/replay behavior. Inline JavaScript syntax passed. Live fade timing and browser volume support remain unverified.

- 6 Dec 2026: User requested Ishq Hai start at wedding logo page. Index commit daaf197 delays audible playback until logo reveal detected (with invitation-entry fallback), attempts silent media preparation on initial trusted click, hides speaker until romance begins, retains subsequent track transitions and final fade. Royal entrance/Ganesha temporarily silent pending devotional track. Inline JavaScript syntax passed; live playback timing and delayed audible playback on mobile browsers remain unverified.

- 6 Dec 2026: User requested three more seconds removed from Ishq Hai. Index commit 563f2d6 implements a 3-second playback offset into the existing 37-second-trimmed MP3 (effective original start 40 seconds), including loop restart. MP3 unchanged; inline JavaScript syntax passed; live seek and playback verification pending.

- 6 Dec 2026: User requested Shubhaarambh as the temporary final-phase track instead of Ishq Hai. Index commit b7ea8cb extends the celebrations music zone through Venue, Forever and final invitation, retaining five-second final fade-out and existing crossfade/visibility/mute logic. Scrolling back before Celebrations returns to Ishq Hai. Inline JavaScript syntax passed; live playback verification pending.

- 6 Dec 2026: User requested Replay bypass Begin the Experience and return directly to the royal avatar welcome. Index commit 1ef6fdf replaces reload with in-page replay, resets tour, entrance, story, countdown, venue, farewell and audio state, reuses replay click for audio preparation, and retains Ishq Hai logo reveal, Shubhaarambh thereafter from Celebrations, and five-second final fade-out. Replay re-enables music; normal fresh load still requires Begin the Experience. Inline JavaScript syntax passed; repeated replay, animation resets and mobile audio playback need live verification.

- 6 Dec 2026: User approved Aaj Sajeya from its beginning for royal entrance and Ganesha, crossfading to Ishq Hai at logo reveal. Index commit 2ce2dcb extends player to three tracks, preserves replay, chapter switching and ending fade. User must upload original MP3 as assets/wedding-royal.mp3. Until uploaded, opening remains silent. Inline JavaScript syntax validation passed; live crossfade, initial playback, replay and mobile compatibility unverified. Confirm music usage rights before publishing.

- 6 Dec 2026: User approved counting the three-second manual-scroll inactivity delay toward the first slide hold in Celebrations and Venue. Index commit c89c16c passes a 3000ms elapsed credit only when the tour resumes in the current section; initial celebration timer becomes 2s, initial venue timer becomes 0s, subsequent timers and normal automatic journey unchanged. Effective intended delays are 5s and 3s respectively, excluding repositioning and rendering time. Inline JavaScript syntax passed; live timing verification pending.

- 6 Dec 2026: User reported similar manual-scroll delay in Our Story. Index commit 6f2a504 starts story preparation/playback after 180ms of settled manual scrolling when the section spans the viewport's 45% line; retains three-second tour-resume timer, avoids unnecessary repositioning when story already occupies that line, and keeps normal automatic story sequence unchanged. Inline JavaScript syntax validation passed; live timing and mobile playback verification pending.

- 6 Dec 2026: User requested replacing sequential venue photo reveal with simultaneous 0–2s fade, venue details reveal beginning at 3s, unchanged existing detail animation and 1.8s final hold. Index commit fdf5ae8 removes always-visible first photo, reveals all five together, starts on settled manual scroll without waiting for tour timeout, and shares the running animation with the automatic tour. Existing mosaic layout and music preserved. Inline JavaScript syntax passed; live visual verification pending.

- 6 Dec 2026: User selected Kudmayi for Forever & Farewell, approved removal of first 10 seconds and uploaded assets/wedding-forever.mp3 (verified GitHub blob 73ca3613b204d6141f6c05968f0d3aa9703981b7, ID3 header). Index commit 88e94cf extends audio controller to four tracks, switches to Kudmayi when Forever reaches the 45% viewport line, retains Shubhaarambh through Venue, uses existing 2.5s crossfade, common controls, replay reset, visibility handling and 5s final fade-out. Aaj Sajeya asset also verified uploaded. Inline JavaScript syntax passed; live audio, mobile autoplay, transition and replay tests pending. Confirm music usage rights before publishing.

- 6 Dec 2026: User requested final invitation music hold for 3 seconds at normal level followed by 5 seconds of gradual fade-out (8 seconds total). Index commit 8efb3d1 updates final duration and gain calculation consistently across final fade, track settling and crossfade. Other music and visual timings retained. Inline JavaScript syntax validation passed; live playback verification pending.

- 6 Dec 2026: User approved combined 20-second Full HD portrait Our Story reel with picnic/lakeside footage, no blurred boat scenes, revised same-outfit closing shot, smooth transitions and no baked-in black opening/ending. User uploaded replacement assets/story-couple.mp4; GitHub blob b75e61f3e7dbd97d3c22f99803b9a1455be135e2 and MP4 header verified. Index commit 972e341 updates video URL cache version to b75e61f3. Existing countdown preloading, surrounding photo timing, website fades, Ishq Hai, manual scroll and replay logic unchanged. Inline JavaScript syntax passed; deployed playback and asset content/quality verification in browser pending.

- 6 Dec 2026: Added a gently animated antique-gold upward arrow and clickable 'Click here' prompt below Begin the Experience to make initial interaction clear. Index commit 00bcf43 uses the existing start handler, preserves blush styling and supports reduced-motion preference. Inline JavaScript syntax validation passed; live mobile/desktop layout and playback verification pending.

- 6 Dec 2026: User approved final opening screen wording: 'Every forever begins with a beautiful moment.' / 'A journey of love.' / 'A celebration of togetherness.' / 'Come, be a part of ours.' Index commit d6b5517 implements the approved text and responsive typographic hierarchy, preserving blush/gold styling, Begin the Experience and animated Click here guidance. Inline JavaScript syntax passed; live mobile/desktop layout verification pending.

- 6 Dec 2026: User prioritized C (downloadable PDF) and D (WhatsApp sharing) before personalized links/admin. Approved six-page B+C royal/cinematic invitation booklet with original US logo on plain ivory cover (royal court background and stray line removed), Ganesha blessings, family details, both days of celebrations including Phera, five actual venue photographs without couple photo in venue mosaic, closing message and clickable directions. User uploaded assets/wedding-invitation.pdf; GitHub blob c87cc866939d8687cfc28aabc6a27a792487e08d and PDF header verified. Index commit f385002 replaces browser print action with direct PDF download and cache version. Final website URL not embedded yet; mobile download and deployed verification pending. Next: WhatsApp preview thumbnail, metadata and sharing message.

- 6 Dec 2026: User approved proposed WhatsApp share copy and preview direction. Index commit 3feb0f4 adds Open Graph and Twitter title/description metadata, native sharing with complete wedding message, and direct WhatsApp fallback; preserves current invitation query parameters and strips hash. Thumbnail artwork and absolute public OG image URL still pending, as is live WhatsApp verification. Inline JavaScript syntax passed.

- 6 Dec 2026: User confirmed sharing message includes URL and approved royal blush/gold WhatsApp thumbnail. Verified uploaded assets/wedding-share-preview.jpg (blob 4de92b0ea4841ee1540519ad29573018e62a310c, JPEG header). User supplied public Cloudflare URL https://sahilujalawedding.pages.dev/#story; index commit 44075b4 configures root OG URL, absolute OG/Twitter image URLs, JPEG type, 1200x630 dimensions and image alt text. Task D implementation complete; deployed metadata and WhatsApp thumbnail rendering/cache verification pending.

- 6 Dec 2026: User confirmed public thumbnail opens, deployed OG image tag exists, WhatsApp link previews enabled, and manually sharing ?v=3 successfully shows thumbnail while old share URL shows only title/description. With user approval, index commit 5ea23b9 sets share URL query parameter v=3 to mitigate stale preview cache while preserving all other query parameters and removing fragment. JavaScript syntax validation passed; deployed Share Invitation button retest pending.

- 6 Dec 2026: User confirmed WhatsApp thumbnail is visible after the v=3 share URL change. Task D (WhatsApp sharing experience) is complete and user-verified. Remaining priorities: A family-specific invitation links, B secure admin and editability, E permanent free website URL decision, final cross-device QA and optimization. Task C PDF integration is complete; mobile download verification remains pending.

- 6 Dec 2026: User requested final website page sign-off change from The Agrawal & Bhojania Families to The Kadambiya & Bhojania Families. Updated only final page sign-off; individual names and downloadable PDF unchanged.

- 6 Dec 2026: User approved adding both sets of parents to the final invitation page, groom side Deepak Agrawal & Rashmi Agrawal and bride side Shyam Sundar Bhojania & Priti Bhojania, in two columns beneath Sahil & Ujala, followed by Along with / The Kadambiya & Bhojania Families. Updated compact mobile typography, gaps and button row, short-screen CSS and existing viewport fitting minimum scale from .78 to .65. Existing venue, sharing, PDF and replay actions retained; PDF itself unchanged. Inline JavaScript syntax passed. Live mobile visual fit verification pending.

- 6 Dec 2026: User requested both parents' names on second-last Forever starts here scene as well. Added matching two-column parent names below Sahil & Ujala and above hashtag, integrated into existing staggered reveal, compacted top spacing on mobile to leave room for walking avatar. Animation video, playback and transition timing unchanged; final page and PDF unchanged. JavaScript syntax passed; mobile visual overlap/fit check pending.

- 6 Dec 2026: Updated default WhatsApp/native sharing message per user request: removed venue line, moved Sahil & Ujala below Come, be a part of our forever, retained wedding dates, hashtag, v=3 preview URL and existing sharing behavior. JavaScript syntax passed; live deployment retest pending.

- 6 Dec 2026: User requested removal of wedding dates from default WhatsApp/native share message as well. Removed date line only; thumbnail, metadata, website event dates and share URL unchanged. JavaScript syntax passed; live retest pending.

- 6 Dec 2026: User approved poolside Haldi Carnival prototype artwork with illustrated couple faces after reviewing reference wedding festivities video. Uploaded assets/celebration-haldi-poolside.jpg verified JPEG blob 5d73f40f8b0af0dac37ec30e08c4ca9b35f41eb1. Integrated only Haldi slide using contained portrait artwork, mobile 9:16 stage sized to viewport allowance, neutral side margins on desktop, original text preserved for accessibility but visually hidden to avoid duplicating baked artwork. Existing 5-second slide timing, crossfade and music retained; other four slides unchanged. This is a static artwork prototype, not yet layered character/water animation; separate landscape artwork and live device testing pending. JavaScript syntax passed.

- 6 Dec 2026: User requested true staged Haldi animation rather than static poster and approved high-resolution CSS approach, no GIF. Index commit 7cf0565 implements separate clean background and masked foreground, CSS bunting sway, water shimmer, petals, staggered live tagline/title/date/time, 8-second Haldi hold when assets loaded, prior poster fallback, reduced-motion handling; other functions retain five seconds. User uploaded both WebP assets; verified RIFF/WebP headers and blob SHAs: assets/haldi-clean.webp 069ba11491f9aeeda792a4a79e4b109b9b64c6cb; assets/haldi-foreground.webp 019273c8f08643fbe623d1dd771b4d53d66f100a. Foreground is a masked image, not articulated character motion. Live deployment, mobile/desktop visual alignment and smoothness still require testing.

- User reported blurred side background around layered Haldi. Native uploaded artwork measured 941x1672 clean / 941x1671 foreground. Adjusted mobile stage and layer sizing to native ratio, object-fit contain, transparent side fill and viewport fallback; desktop retains contained portrait artwork pending dedicated landscape layers. No other celebrations changed. JS syntax passed; visual retest pending.

- User reported side blur persists on mobile Haldi. Changed mobile-only active Haldi section to edge-to-edge available viewport, temporarily hides generic Celebrations heading, removes 125px frame allowance and uses centered object-fit cover for both layers (minor edge cropping possible depending on phone aspect ratio). Restores existing layout on other slides. Desktop unchanged; JS syntax validated, actual phone visual verification pending.

- User requested consistent 5-second duration for Haldi and all other celebrations. Updated CSS reveal timings: background 0–0.6s, decor 0.4–1s, couple 0.8–1.6s, tagline/title 1.2–2s, date/time 1.8–2.5s; complete composition holds until 5s. Restored uniform 5000ms slide timing. JS syntax passed. Newly generated 4:5 mobile artwork replacement remains pending; no further layout or desktop artwork changes in this commit.

- User explicitly dropped individual Haldi animation, requesting a single static frame for five seconds like other celebrations. Removed layered animation creation and dynamic stage resizing; restored standard 4:5 mobile celebration frame and heading, retained normal slide crossfade and 5000ms timer. New composite 1122x1402 poolside mobile artwork expected at assets/celebration-haldi-mobile-4x5.webp; original 4:5 Haldi art used until upload. Desktop uses previously approved static poolside poster, no new desktop design. JavaScript syntax passed; new asset upload and live check pending.

- User rejected earlier composite side appearance and approved newly generated full-width 4:5 poolside Haldi poster with illustrated couple and baked-in title, tagline, 11 Feb 2027 and 10 AM. Verified source 1122x1402 pixels; prepared optimized WebP at same resolution. Mobile code now expects assets/celebration-haldi-final-mobile.webp and hides duplicate HTML event text visually once loaded, preserving accessibility. Original mobile artwork fallback remains until upload. Five-second static presentation and other celebrations unchanged. Desktop redesign deferred. JS syntax passed; upload and live testing pending.

- User uploaded final approved 4:5 static Haldi mobile artwork. Verified GitHub asset blob 5fed095a7ec9031a7a170a5512b8b82965da489d and index reference. Five-second slide timing retained. Live mobile fit verification pending.

- 6 Dec 2026: User approved final Ring Ceremony & Sangeet Night mobile artwork inspired by reference Bollywood Night: open starry twilight sky without top curtains, flowers or hanging lamps; gold lit arches, stage lanterns, fountain, dancing illustrated couple, 10 February 2027 6 PM onwards. Converted exact approved PNG to high-quality WebP at native 1122x1402, no crop/stretch. Mobile slideshow loads assets/celebration-sangeet-final-mobile.webp when available and visually hides duplicate HTML text while retaining accessible event information. Existing artwork fallback, 5-second timing, desktop and other functions retained. Inline JavaScript syntax passed. Asset upload/live testing pending.

- 14 Dec 2026: User reported WhatsApp now renders a compact square thumbnail cropping original landscape preview and requested full image with text beneath. Approved new square gold/ivory wedding artwork, optimized to 1000x1000 JPEG (254899 bytes). Updated OG and Twitter image URLs to assets/wedding-share-preview-square.jpg, OG dimensions to 1000x1000 and shared URL v=4 for fresh preview cache. Existing share message, website and original asset retained. Upload and live WhatsApp testing pending. Square artwork addresses cropping but WhatsApp controls whether preview is compact or large; full-width preview cannot be guaranteed by metadata.

- 14 Dec 2026: User uploaded square preview as PNG instead of JPEG. Verified PNG header, dimensions 1254x1254, GitHub blob 400e03c54a0d2a4e395a95a40ffe1cfdb5d68888. Updated all OG/Twitter preview references and MIME type to PNG, dimensions to actual image size, share URL version to v=5 to avoid cached missing JPEG. JS syntax validation passed; live WhatsApp preview test pending.


### 14 December 2026 — Social sharing thumbnail
- Confirmed `assets/wedding-share-preview-square.jpg` exists (254,899 bytes).
- Updated Open Graph and Twitter image references in `index.html` from the square PNG to JPG, and MIME type to `image/jpeg`.
- Pending: verify deployed preview and WhatsApp rendering/cache; no visual invitation changes.


### 14 December 2026 — Combined WhatsApp sharing
- User confirmed direct link produces thumbnail, while Share Invitation produces message without thumbnail.
- Changed native share to a single text payload containing the approved invitation message and URL, matching WhatsApp fallback. Removed forced v=5 URL parameter while preserving other query parameters and stripping hash.
- No artwork or message changes. Pending deployment and real WhatsApp test; preview generation remains controlled by WhatsApp.


### 14 December 2026 — Sharing approval and farewell animation
- User confirmed Share Invitation button shows thumbnail and invitation message; approved leaving direct URL sharing as thumbnail only.
- User requested removal of avatar fade-out on penultimate Forever starts here page. Removed the scripted final 1.05-second opacity fade and end-of-video hide; avatars retain the final video frame until scrolling away. Existing walk, text, replay/reset and transition to final invitation remain unchanged.
- Pending live visual verification; source video itself was not modified.


### 14 December 2026 — Extended family names on final page
- Removed the second invitation paragraph beginning 'Together with our beloved families' to free space.
- Retained both sets of parents, added Bharat Agrawal & Sudha Agrawal and Prakash Agrawal & Anju Agrawal on groom side, and Sitaram Bhojania & Lalita Devi Bhojania on bride side.
- Arranged couples in two top-aligned columns with compact spacing and wrapping; existing responsive fit retained. No change to PDF, share message, other pages or family footer. Pending live mobile/desktop layout verification.


### 14 December 2026 — Parent-friendly WhatsApp invitation wording
- User approved shortened Option 1: 'Two hearts. Two families. One beautiful forever. ❤️\n\nWith immense joy and the blessings of the Almighty, we invite you and your family to celebrate the wedding of our beloved Sahil & Ujala.\n\nWe look forward to your gracious presence and blessings.\n\nWith warm regards,\nThe Kadambiya & Bhojania Families\n\n#FromTrekToUS'. Updated the Share Invitation message in index.html, retaining the existing combined text and URL payload, thumbnail metadata and sharing behavior. Pending live deployment verification.


### 15 December 2026 — Separate invitation variants (phase 1)
- User selected pages 1, 4, 6, 15, 16 and thumbnail 18 for first phase. Added Cloudflare Pages middleware with ?side=groom and ?side=bride, retaining original combined URL.
- Bride variant reverses landing, cover, welcome family order and reveal timing, penultimate couple name and final couple name. Each variant displays only its own extended family and family surname on the final page. Both parents remain on penultimate page.
- Tested HTML transformation against current index.html for family order, filtering, names and combined fallback. Live deployment not yet tested. Bride thumbnail target assets/wedding-share-preview-bride.jpg; middleware retains existing thumbnail until new JPEG is present. WhatsApp message, PDF and browser/social preview titles unchanged pending separate approval.


### 15 December 2026 — Family sequence refinement
- Bride-side Forever starts here page now displays bride's parents first, groom's parents second, alongside Ujala & Sahil.
- Verified generated groom-side final page contains only Deepak/Rashmi, Bharat/Sudha, Prakash/Anju Agrawal and The Kadambiya Family, with no bride-side details. Existing final-page filter retained. Original combined page unchanged. Live deployment verification pending.


### 15 December 2026 — Bride-side thumbnail uploaded
- Confirmed assets/wedding-share-preview-bride.jpg exists in GitHub (376410 bytes). Existing middleware selects this image for bride-side requests when available. Pending live deployment and WhatsApp preview verification.


### 15 December 2026 — Final-page host names
- Groom variant: replace final-page couple name with Gayatri Devi Agrawal; remove Deepak Agrawal & Rashmi Agrawal from final-page family list; retain Bharat/Sudha and Prakash/Anju.
- Bride variant: replace final-page couple name with Sitaram Bhojania; remove Shyam Sundar Bhojania & Priti Bhojania; retain Sitaram Bhojania & Lalita Devi Bhojania as previously listed (user did not request removal).
- Validated rendered final sections and unchanged combined invitation. Other pages, sharing, and PDF unchanged; live verification pending.


### 15 December 2026 — Family-specific WhatsApp messages
- Bride-side share message uses Ujala & Sahil, signed on separate lines by Shyam Sundar Bhojania and Priti Bhojania.
- Groom-side share message uses Sahil & Ujala, signed on separate lines by Deepak Agrawal and Rashmi Agrawal.
- Exact requested wording and line breaks validated against generated HTML; existing URL preservation and single text payload retained. Combined invitation unchanged. Pending live WhatsApp verification.


### 29 December 2026 — Faster WhatsApp share thumbnails
- Optimized both family preview JPEGs to 800 × 800 px: groom 95,352 bytes (was 254,899), bride 96,346 bytes (was 376,410). Preserved original files and designs; versioned v2 image URLs avoid stale image caching.
- Family-specific OG and Twitter preview images use the new assets and correct 800 × 800 metadata; bride preview title/alt use her name first. Corrected original combined preview dimensions to 1000 × 1000. Removed the bride-side image HEAD lookup because both new assets ship in the same commit. Added long-lived caching only for versioned thumbnail assets.
- Existing invitation URLs, on-page content, share payloads and animations are unchanged. WhatsApp preview rendering and page cache remain outside website control; live share test pending.


### 29 December 2026 — Compact share-preview responses and smaller JPEGs
- Confirmed live v2 JPEGs (95–96 KB) and correct metadata. Reduced thumbnails further to 640 × 640: groom 55,991 bytes, bride 60,128 bytes, regenerated from originals; retained v2/original assets for cached links.
- Recognized WhatsApp/Facebook link-preview crawlers now receive a small HTML document with the same family-specific Open Graph and Twitter metadata, without reading/transforming the full ~169 KB invitation. Ordinary guest browsers and in-app WebViews receive the full page at the same URLs. Explicit view=full fallback; share handler strips that parameter.
- Maintains cache separation by user agent, long-lived versioned image caching, family-specific messages and existing layouts. Actual WhatsApp rendering/latency still depends on its preview service and caches.


### 29 December 2026 — iPhone avatar transparency compatibility
- User reported full horizontal blue rectangles behind both opening Namaste/palace and Forever walking avatar clips on iPhone, while Android renders correctly. Recording confirms the entrance rectangle. Both original assets are VP9 WebM with an alpha plane; affected iOS decodes color without alpha.
- Preserved originals and converted their exact animation frames/alpha into side-by-side H.264 MP4 (960×540 displayed, 1920×540 packed, 30 fps, 6.5667s/8s, silent, fast-start, ~862/855 KB). New assets avatar-motion-ios-alpha-v1.mp4 and forever-walk-ios-alpha-v1.mp4. iPhone/iPad and desktop-mode iPad select packed MP4; regular Android/desktop retain WebM and existing layout/timing. WebGL reconstructs alpha; Canvas2D is fallback. Invisible decoder prevents unkeyed blue rectangle. Entrance loading/fallback and farewell preload, final-frame hold, replay/reset and transitions retained.
- Verified sampled alpha against the original frames, inspected composites, tested iOS/iPad/Android source selection and software-renderer lifecycle with mocked DOM, and checked generated family-variant inline JS syntax. Physical iPhone and real-browser GPU rendering not verified in this environment; user device retest required after deployment. Original fine blue edge fringe is not altered.


### 29 December 2026 — Cross-device approval and original combined invitation parity
- User confirmed avatar testing passed on iPhone and Android, closing the earlier blue rectangle issue. The original combined site already inherits the shared index.html avatar compatibility, farewell and other approved visual changes.
- Extended the latest versioned 640×640, 55,991-byte JPEG and compact crawler HTML (1,623 bytes) to the original combined URL. The optimized groom image is the same design as the original combined thumbnail; reused it rather than duplicating artwork. Added the view=full fallback and stripped its query parameter when sharing. Root canonical preview URL remains unchanged.
- Kept Sahil & Ujala, both family columns with existing names, and the approved combined WhatsApp sign-off The Kadambiya & Bhojania Families. Side-specific host names and filtering remain exclusive to the bride/groom links. No changes to invitation design, PDFs, music, events, or animations. Automated checks confirmed identical bride/groom rendered HTML and crawler responses, correct combined metadata and final-page content, and valid inline JS for all three. Live deployment verification pending.


### Original combined invitation — Couple-authored WhatsApp message
- User requested the original combined link's Share Invitation message to be authored by Sahil and Ujala, not their families. Updated only the combined middleware branch: “With immense joy and the blessings of the Almighty, we invite you and your family to join us in celebrating our wedding.” Sign-off “With love,\nSahil & Ujala”. The other approved lines, hashtag and shared link are retained.
- Verified bride and groom render output remains identical, both combined final-page family columns remain intact, all crawler metadata stays unchanged, and inline scripts pass syntax checks. Live deployment pending.


### 31 December 2026 — Full-stop removal across all three invitations
- User approved removing full stops from guest-facing website text, accessibility descriptions, social-preview descriptions and WhatsApp messages. Kept the Our Story written paragraphs hidden and unchanged per user clarification; existing cinematic photo/video presentation, PDF and artwork assets remain unchanged.
- Updated shared index and family middleware; welcome heading uses an em dash, WhatsApp opening lines use line breaks, and preview sentences use em dashes. Dynamic welcome/event/gallery text is normalized at rendering so published content cannot restore sentence-ending full stops. Preserved technical punctuation in URLs, paths and code.
- Tested generated combined, groom and bride HTML: no periods in visible text or share messages; correct family-specific names/sign-offs, combined couple-authored share and crawler metadata; inline JavaScript parses for all three. Physical device/live Cloudflare verification pending; embedded image and PDF text not audited or changed.


### 31 December 2026 — Ganesha artwork punctuation correction
- User reported the English blessing still ended with a full stop because the dot was baked into the raster artwork. Retouched only the tiny period on both original Ganesha images, preserving the lettering, layout, Hindi shloka and original dimensions. Inspected corrected desktop (1672×941, 427,484 bytes) and mobile (941×1672, 415,484 bytes) artwork; optimized WebP re-encoding introduces minor pixel-level compression differences.
- Added versioned ganesha-desktop-v3.webp and ganesha-mobile-v3.webp; updated the shared intro asset reference for all three variants, retaining v2 assets. No animation, text layout or other images changed. Inline JS syntax checked; live deployment/device verification pending.


### 31 December 2026 — Sequential music chapter transitions
- User requested no overlapping vocals for Ishq Hai → Shubhaarambh and Shubhaarambh → Kudmayi: outgoing song completely fades within its chapter, next song begins on its own page. Preserved Aaj Sajeya → Ishq Hai 2.5-second equal-power overlap and 45% normal volume, existing song sources/offsets, chapter trigger at 45% viewport line, replay and final 3s hold + 5s fade.
- Guided tour fades the outgoing track over 1.5 seconds near the end of Our Story reel and during Venue's 1.8-second final hold; if a scene is skipped/ends early it finishes the fade before moving into the next chapter. Scroll-driven manual entry fades by proximity, and immediate jumps cut the old track before starting the new track, never overlap. Manual interruption cancels an outstanding pre-fade, and mute/visibility/replay lifecycle resolves it safely.
- Verified syntax for inline scripts and simulated player timing: original opening overlap, both chapter fades reaching silence before next song, zero simultaneous audible tracks in later switches, final hold/fade and replay reset. Live browser and physical iPhone volume behavior remain unverified.


### 31 December 2026 — Extend outgoing chapter fade by 0.5 seconds
- User requested both outgoing transitions last a half-second longer. Increased shared chapterFadeMs from 1500 to 2000 ms, retaining the existing fade start points. Guided tour already awaits the fade before advancing, so the outgoing scene may hold briefly longer to guarantee zero overlap. Aaj Sajeya → Ishq Hai, final fade, scroll-proximity fade, song assets and family variants unchanged. Inline JS syntax verified; live playback pending.


### 31 December 2026 — Eliminate intentional silent interval between later music chapters
- User clarified half-second extension was meant to eliminate the silent gap, and approved synchronizing the fade to page scrolling. Removed the independent 2s pre-fade timer, story/venue pre-fade hooks and tour wait. Outgoing remains at normal gain on stationary scenes (unless next chapter is already partially visible), fades by viewport position during scroll, reaching the existing chapter switch at 45% height. Programmatic scroll invokes the music sync in its own frame; manual scroll uses shared logic. At boundary, pause outgoing before invoking play on preloaded incoming in same update; no intentional silent wait or overlap. Existing track assets/offsets, 45% normal volume, opening 2.5s equal-power crossfade, final 3s+5s ending, mute/replay and visual scene durations preserved. Actual fade duration now varies with scroll speed; rapid jumps switch immediately. Browser buffering and volume controls can affect perceived result.
- Mock tests verified both stationary holds, gain positive until boundary, same-update play invocation and zero outgoing/incoming overlap after opening, final hold/fade and replay. Generated combined, groom and bride scripts parse. Latest Cloudflare deployment and real-phone audio verification pending.


### 31 December 2026 — Family-authored logo page for bride and groom variants
- User approved Option 1 for logo page: keep “With the blessings of the Almighty and our elders”, followed by “We invite you to celebrate the wedding of our beloved”, then “Sahil & Ujala” on groom side or “Ujala & Sahil” on bride side. Main/friends site retains “We, Sahil and Ujala” and “Invite you to celebrate our wedding”. Do not change final invitation message: user clarified the journey of togetherness is for families as well as the couple, so its existing text works for all versions.
- Implemented exclusively in family middleware, using existing first/second animation slots and family-scoped font/layout rules for the longer lead and script couple names. No other page, thumbnail, share text, music, dates or animation delays changed. Verified generated main HTML byte-for-byte unchanged; groom/bride HTML differs only in cover text and scoped CSS, all preview responses unchanged, inline JS parses. Live mobile/desktop layout verification pending.


### 31 December 2026 — Phera timing after midnight
- User changed Phera from 11 February 2027 at 11 PM to **12 February 2027 at 2 AM Nepal time**, after the evening of 11 February. Explicitly omit the Phera date from guest-facing slide to avoid implying a third day of celebrations; show Phera and 2:00 AM only (existing description retained). Overall wedding dates 10–11 February, calendar, venue and other four event details unchanged.
- Updated static fallback, renderer normalization and API default/legacy saved event mapping. Internally retain actual 12 February with hideDate:true; omit date element on Phera slide, preserve all artwork, five-second slide cadence and family variants. Verified mock renders for existing old Phera and legacy missing Phera, and API legacy mapping; scripts parse. Downloadable PDF has not been changed and requires a separate timing edit if it lists the old schedule. Live deployment/visual verification pending.


### 31 December 2026 — Final Phera time correction
- User changed Phera from 2:00 AM to **1:00 AM Nepal time on 12 February 2027**. Guest slide continues to show Phera and the time only, without date. Updated static fallback, renderer and default/legacy API schedule. Other functions, wedding dates, artwork and variants unchanged. Downloadable PDF remains unchanged; live deployment verification pending.
