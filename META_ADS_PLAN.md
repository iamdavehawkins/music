# Meta Ads Plan — music.iamdavehawkins.com

Low-budget campaign plan for driving traffic from Meta (Facebook/Instagram) to the archive site, optimized for a small daily spend with multiple creatives in test.

## 1. Pixel setup (implemented this round)

The base Meta Pixel and event tracking are now wired into `index.html` / `script.js`:

- **Base pixel + PageView** — `index.html` `<head>`, placeholder ID `YOUR_PIXEL_ID`.
- **Lead** — fires on submit of the email signup form (`#emailForm`). This is the strongest, cheapest signal on the site and the recommended primary optimization event.
- **ViewContent** — fires when a track starts playing (`content_type: 'song'`) or a video facade is clicked (`content_type: 'video'`). Good secondary/engagement signal, high volume.
- **StreamingLinkClick** (custom) — fires on outbound clicks to Bandcamp, Spotify, or Apple Music. Closest proxy to purchase intent, but off-site so Meta can't see if it converts.
- **Download** (custom) — fires on mp3 download link clicks.

**Before launching:**
1. Create a pixel in [Meta Events Manager](https://business.facebook.com/events_manager) if you don't have one, and swap `YOUR_PIXEL_ID` for the real ID in both places in `index.html`.
2. Verify events are firing with the Meta Pixel Helper browser extension or the Events Manager "Test Events" tab.
3. Set up **Conversions API** later if budget grows — not needed to start, but it improves match quality once you're spending enough to care about iOS/ATT signal loss.
4. Build a **Custom Audience** from site visitors (past 180 days) now, even before you spend a dollar on ads — every day it's not running is warm-audience data you don't get back.

## 2. Campaign objective & structure

- **Objective:** Leads (on-Facebook lead form is *not* what we want — use "Website" conversion objective pointed at the `Lead` pixel event, since the goal is growing your own list, not a Meta-hosted form).
- **Structure:** one campaign, one ad set to start. Splitting budget across multiple ad sets at low spend starves each one of the ~50 conversions/week Meta's algorithm needs to exit learning phase. Keep it simple until spend supports more.
- **Budget:** Advantage+ (campaign budget optimization) on, even with one ad set — no reason not to.
- **Placements:** Advantage+ placements (automatic). Manual placement selection almost always costs more per result at low budgets; let the algorithm find the cheapest inventory (usually Instagram Reels/Feed for a visual, music-adjacent audience).

## 3. Budget & pacing

Scales to whatever you actually commit — rough guide:

| Daily budget | Structure | Notes |
|---|---|---|
| $5–10/day | 1 ad set, 2–3 creatives, sequential testing (swap losers out weekly rather than running all at once) | Tight; expect a slow learning phase (2–3 weeks to real signal) |
| $15–25/day | 1 ad set, 3–4 creatives concurrently | Should exit learning phase in ~1–2 weeks |
| $30–50/day | 1 ad set (4–6 creatives) + 1 small retargeting ad set (site visitors / video viewers) | Enough to run a real creative test *and* start retargeting warm traffic |

Rule of thumb: don't run more concurrent ad variants than you can feed roughly 5-10 results each per week. Fewer, better-fed creatives beat a wide spread that never reaches significance.

**Minimum commitment:** run each test for at least 4-7 days before judging — don't kill a creative on day 2 because CPL looks bad; Meta needs to explore first.

## 4. Audience

Start broad, let Advantage+ do targeting — but seed it:

- **Core audience:** Interests adjacent to your sound/scene (name 3-5 comparable artists, "singer-songwriter," "indie folk," relevant Denver/Colorado local-music interests if you want a geo tilt), ages 18-45, US (or Denver metro + top city if you want a local-first push for shows).
- **Custom Audience:** website visitors (once pixel has 100+ events), engaged Instagram/Facebook page followers if you have any.
- **Lookalike:** once the email list or pixel audience hits ~100 people, build a 1% lookalike — usually outperforms interest targeting once you have seed data.
- Avoid stacking too many exclusions/narrow layers at this budget; broad + good creative outperforms narrow + mediocre creative when spend is this low.

## 5. Creative testing plan

This is where a low-budget campaign wins or loses. A few principles:

1. **Test hooks, not just images.** The first 1-2 seconds of a video or the headline of a static ad matters more than production quality. Vary the *angle*, not just the asset:
   - "New song out now" (release-driven)
   - "All my music, free, no algorithm" (the actual site pitch — this is a strong, unusual hook)
   - A specific lyric or emotional line as text overlay
   - You talking direct-to-camera for 5-10 seconds vs. a static cover-art + audio clip
2. **Format mix:** at least one vertical video (Reels-native, even just a lyric-over-waveform clip using an existing track), one static image (cover art), one carousel if you have 3+ singles worth showing.
3. **Copy variants:** short punchy vs. slightly longer/personal. Test one CTA around the email list ("join the list, no algorithm in between us" — reuse your own site copy, it's good) vs. one CTA around streaming ("hear the whole archive free").
4. **Naming convention** so results are legible later: `creative_v1_hook-newrelease_format-video`, etc.
5. **Kill criteria:** at low budget, judge on **cost per Lead** first, CTR second (CTR without conversions is a vanity metric). Cut anything with zero or near-zero Leads after ~$20-30 spent on it individually.
6. **Refresh cadence:** rotate in 1 new creative every 1-2 weeks even if winners are performing — ad fatigue hits fast on small, geographically narrow audiences.

## 6. Measurement & iteration loop

- **Primary metric:** cost per Lead (email signup).
- **Secondary:** cost per ViewContent (song/video plays) as an engagement health check, StreamingLinkClick as a directional (not causal) Bandcamp-interest signal.
- **Weekly review:** pull Ads Manager breakdown by creative — pause bottom performer, keep top 1-2, add one new variant.
- **Attribution window:** default 7-day click / 1-day view is fine at this budget; don't overthink multi-touch modeling yet.
- **Off-platform check:** cross-reference Bandcamp/Spotify-for-Artists stats and buttondown subscriber growth weekly against ad spend — the pixel can't see the actual sale or the actual list-confirm, so this manual check is your real ROI signal.

## 7. Suggested first-run configuration

- Campaign objective: Website conversions → Leads
- Budget: whatever tier from section 3 you're committing to
- 1 ad set, broad-ish interest targeting (no narrow stacking), Advantage+ placements
- 3-4 creatives on day one following the hook matrix in section 5
- Let it run untouched for 4-7 days minimum before any changes
- Weekly: cut worst creative by cost-per-Lead, add one new hook, check off-platform numbers

## Open questions for you

- Do you want a Denver/Colorado geo tilt (for shows/local awareness) or fully broad US?
- Any existing Instagram/Facebook page with followers to seed a Custom Audience/Lookalike from day one?
- Confirm the Pixel ID once created so it can be dropped into `index.html`.
