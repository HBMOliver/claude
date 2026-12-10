# SocialStream: four concepts and a mix

Four whole-page concepts for SocialStream, built from ideas in six Framer sites the client sent
(Talentank, Conversion, Cutflow, Marketia, Strivai, Scrolla). They share the words and the working
parts; each one has its own markup, structure and look. A fifth page, Aurora Mix, puts Aurora's look into
Scrolla's layout. The client asked for it after seeing the four ("aurorat kevernem ezzel", with the Scrolla link);
Aurora itself is unchanged.

| Concept | Lead reference | Look | Published |
|---|---|---|---|
| Pulse | Scrolla | White page, black rounded panels, one hot rose. Reel cards float round the claim. | https://claude.ai/artifact/D7G86aKgXU2nqcDZgQKA8e |
| Premiere | Talentank (Marketia for the giant running words) | Black and cinematic. The claim's two sentences sit above and below a wide film band. | https://claude.ai/artifact/F4yHZA3CbyoiQ7mN5ckVmT |
| Aurora | Conversion (Strivai for the horizon light and the glass) | Night blue with a moving aurora. Real results float on glass cards. | https://claude.ai/artifact/PtcSvRhunabu4nDLBXoL82 |
| Studio | Cutflow | Warm grey with white cards and one coral. The film plays like a story, with reels peeking out behind it. | https://claude.ai/artifact/2GpEg95SqLphnNoG937xu2 |
| Aurora Mix | Scrolla's layout in Aurora's look | Night blue. The first screen, the services, Kiknek and the last call sit in inset panels with the aurora moving inside. The film stands beside the claim like a post, and the real numbers run along the panel's foot. The reels close in on the statement, the services are big-object cards over two running tag rows, the stat cards come with a running row of reels, the with-us card lies over the elsewhere card, the steps are big numbered cards, the reviews are a row you scroll, and a giant wordmark sits at the end. A light follows the cursor round the first screen. It opens on the film alone (asked for on 2026-11-12). Scrolling on, on wide screens the film shrinks into its card while the panel and the claim come in; on phones and short screens the panel rises over it. Since 2026-11-15 blue-purple leads and red-pink is only the accent ("too pink" before): the colours are variables at the top of `mix.css`, and the 3D objects are recoloured copies for Mix only (`assets/*-mix.webp`). The film it plays is the sizzle in `video/sizzle/` (since 2026-11-16; before it, the films in `video/film/`). | https://claude.ai/artifact/C52b5BBkmGw83WvDFJyZCF |

The published pages are private until they are shared from their Share menu.

## What every concept keeps

- **First screen:** the claim is the headline: "A social media meghalt. Az érdeklődés vette át a helyét." Aurora Mix is
  the exception the client asked for: it opens on the film, which says the claim itself, and the headline arrives
  with the scroll.
  - "social media" is struck through the middle.
  - The free-audit button is beside it.
  - Tenerife and Budapest are not on it.
- **Language:** Hungarian first, with an EN switch.
- **Numbers:** only the real ones (see `content.mjs`).
- **Testimonials:** word for word.
- **Contact:** the audit form writes an email to hello@socialstream.hu, the same as in Daylight.
- **Business problems:** one for each service, in their own block before the services. Each one links
  to the service card that answers it (new, see COPY.md).
- **Motion when nobody scrolls:**
  - the brand film
  - running rows
  - floating objects
  - each concept's own loop
- **Cursor:** each concept has something on its first screen that follows the mouse, and its buttons
  pull toward a cursor that comes near.
  - Phones have no cursor, so their pages keep their own motion.
  - With reduced motion, nothing follows and nothing loops.

## Files

- `content.mjs`: every word in both languages. Each service carries its `pain`, the problem it answers.
- `parts.mjs`: shared markup (claim, film, reel, rail, form, questions, footer, `toSvc` link). It renders two ways
  (`render()`): both languages in one page for the concepts (Hungarian in the element, English in `data-en` or a twin
  span, files linked relatively), or one language per page for the live site (`render({ lang, root: '/' })`: only
  that language's words, files linked from the root, the HU / EN / ES switch links to the other languages' pages, a menu
  button on tablets and phones, the footer's links). The concepts' output is byte for byte what it was before.
- `concepts/<name>.mjs`: each concept's own page. `mix.mjs` exports its sections one by one (`heroSec`, `painsSec`,
  `servicesSec`, `statCards`, `stepsSec`, `whoSec`, `quote`, `teamSec`, `offerSec` and the rest) and `main()`, so the
  site's pages are built from the same parts.
- `site/` (since 2026-11-16): the pages of socialstream.hu beyond the home page.
  - `pages.mjs`: one entry per page (its address in both languages, title, description, heading, answer, and the
    words only it has), the menu's links. Every word in it is new (COPY.md) but says only what content.mjs says.
  - `head.mjs`: each page's head lines: canonical, the hu / en / es / x-default alternates, share tags, structured data.
  - `es.mjs` and `es-words.mjs` (since 2026-11-18): the Spanish pages. The site's words stay in Hungarian and English;
    a Spanish page looks each English text up in `es-words.mjs` ([English, Spanish] pairs) through `word()`, and its
    addresses are `es.mjs`'s `SLUGS` (at the root of socialstream.es since 2026-11-26, under socialstream.hu's
    `/es/` before). A missing Spanish text stops the build; `SS_ES_TODO=1 node tools/site.mjs`
    writes the missing ones to `dist/es-todo.mjs` instead. Spanish pages show the English page's euros the Spanish
    way (216K €, 0,29 €) and, since v18, play the film's own Spanish cuts (the English ones before).
  - `films.mjs` (since v18): where each language's two cuts of the brand film are. Pulse's Media Storage holds
    them (at `https://socialstream.hu/m/<id>.mp4`, with seeking and a year's cache), so they no longer travel in the
    site's ZIP; each entry keeps the uploaded file's sha256, and a cut not stored yet travels in the ZIP as before.
  - `templates.mjs`: one template per kind of page (home, services, service, about, audit, faq, contact).
- `site.css`: the site's additions to Mix's look (subpages, menu, footer links); only the site's pages load it.
- `base.css`: shared mechanics.
- `<name>.css`: each concept's look.
- `ss.js`: language, form helpers. Copied from Daylight.
- `kit.js`: the behaviour the concepts share:
  - arrivals and counters
  - the film (since v19: a phone in Low Power Mode refuses a film that starts by itself, so the still stays, without
    a Play button, and the film starts at the visitor's first touch, click or key)
  - running rows
  - lighting words
  - scroll drift
  - the cursor light
  - `[data-follow]` followers and magnetic buttons
  - the menu
  - the audit form
- `reels.js` (Aurora Mix only, since 2026-11-15): Mix's 19 reels (six around the statement, 13 in the rail) are short silent loops (`assets/r-*.mp4`, 360x640,
  2.1-5.3 s, 3.0 MB together; since 2026-11-16 the two big ones by the statement are the smartwatch ad and Prof Enzo, and the
  Latvia clips are Up To Youth's with event titles, the Türkiye film DELSAS's) over their posters (`assets/r-*.jpg`), with a reel's furniture in markup: a progress
  bar, the side icons, whose post it is. A clip loads and plays only while its card is on screen. With reduced motion
  or a data saver only the posters show. In Low Power Mode (since v19) the posters show until the visitor's first
  touch, then the clips play; a refused film or clip sends the event `ss-refused`, so `kit.js` and `reels.js` both
  wait for that touch and start everything in it, the clips further down too.
- `tools/reels.py`: cuts those clips and posters from the founder's footage (paths are local to the founder's Mac).
  Captions are burned in only where the words are real: the clients' own edits (FlyX, András, Prof Enzo, Up To
  Youth, Miskolc Plaza), event titles on Up To Youth's Latvia clips (written for the site since 2026-11-16, when the founder asked for them
  to read as event videos; before that, the words said in them), the Türkiye film's own subtitles
  set for a vertical frame, the Nike spec ad's two end lines laid over its shots, and the two smartwatch ads (added
  2026-11-16): a creator's opening line (transcribed on the Mac, set at the top so the watch stays clear) and the V89
  ad's own caption. Those two are labelled "Okosóra hirdetés" without the brand's name (the V89 caption still names
  the model), and the founder cleared both for the site. For the other new clips the founder has the consent of the
  people shown; the FlyX customers and András's reels come from the clients' own published videos.
- `tools/team-portraits.swift` (since 2026-12-09, remade 2026-12-10): the team photos, all on the warm cream wall of the brand shoot ("brand fotózás LIDIA, OLIVÉR, DÁVID" on Drive). Olivér is Oliver5.jpg (facing the camera in the armchair with the MacBook, the founder's pick on 2026-12-10), David is David3.jpg (the laptop on the stool); both are cropped from the shoot, face centred. Bálint was shot elsewhere: `cutout` cuts him out with Apple Vision on this Mac and sets him on a cream wall made from the shoot's colours; his photo ends at the chest, so zoomed out his shoulders and foot fade into the wall. Used as: `oliver face=0.23 top=0.28`, `david face=0.16 top=0.24`, `balint cutout face=0.315 top=0.30`. Originals (the shoot's at 2400 px) in `team-src/`; `swift tools/team-portraits.swift team-src/<name>.jpg assets/team-<name> [cutout] [face=…] [top=…]` writes the `.jpg` and `-400.jpg`. The team is three: Olivér, David and Bálint (the developer David left the page on 2026-12-09).
- `build.mjs`: writes `pulse.html`, `premiere.html`, `aurora.html`, `studio.html`, `mix.html`. It stops on an em dash
  in visible copy.
- `tools/artifact.mjs`: packages each page for claude.ai.
  - `dist/<name>/index.html` with styles and scripts inlined.
  - `dist/<name>/files.json`, the assets to publish with it.
  - `dist/<name>.html`, a local test wrapper.
- `lab/check.mjs`: checks each page on desktop and phone without looking at it:
  - first screen, strike line, film and its button
  - running rows, counters, the form, English
  - the problems and their links, cursor followers
  - reduced motion, no sideways scroll
  - on the site: `index` is the home page (English by its EN link), `site` every other page from the sitemap (the
    first screen, the cursor followers, the row running at rest, the form in the page's language, the phone menu, no
    sideways scroll at 1440 and 1100 with a mouse at the edges and at 390 and 320, reduced motion), and that a page's
    language comes from the page alone, not from a choice the browser remembers from the one-page site of before.
- `lab/lowpower.mjs` (2026-11-18, v19): Low Power Mode played in Chrome. A stub refuses `play()` outside a touch,
  click or key that counts, as WebKit does (a touchstart does not count, so the page must try again), and the checks
  follow the films and reels through it: the still without a Play button, everything starting at the first tap, the
  sound button as the first touch, a computer, a page of reels, and reduced motion and an ordinary phone as before.
  It is a model of the rule, not an iPhone. `node lab/lowpower.mjs http://localhost:4565 [folder for screenshots]`.
- `lab/sitecheck.mjs`: each domain's folder with the address it is served at (since 2026-11-26 two pairs, .hu and
  .es; a folder's domain comes from its sitemap): every file and page answers 200; each page's head (language, one
  h1, a title and description of its own, its canonical address, the alternates both ways, share tags, structured
  data with what its kind of page needs); no words of the other language; every link inside the site goes somewhere
  real; the sitemap, robots.txt, llms.txt and 404 page; and in a browser on every page no failed request, console
  error or other host, nothing left unarrived, no sideways scroll at 390.

## Logo (2026-11-12)

The approved logo (direction G2) comes from the kit in `../../brand/socialstream-logo/kit/`. Its files are
copied unchanged: the header files and the corner mark into `assets/`, and the favicon set from `kit/web/` to
this folder's root, where the head's root paths (`/favicon.ico` and the rest) find it. The page keeps its own
`theme-color` instead of the snippet's.

- **Header:** `nav()` in `parts.mjs` takes `{ ground, dark, film }` and stacks the files in one cell; `base.css`
  shows one at a time.
  - From 480 px wide: the small-cut horizontal lockup, 172 x 30 px.
  - Narrower: the phone alone. The kit's floor for the lockup is 140 px, more than a phone's bar has room for.
  - Light or dark files by the page's ground; Pulse switches to the dark ones over its black panels (`on-dark`).
  - While Mix's opening film lies under the bar, the corner mark (`on-film` in `kit.js`).
- **On the film:** Mix's and Studio's account line uses the corner mark, the kit's mark for video.
- **Mix's footer** (Mix is the page going live on socialstream.hu): `footer(cls, big, kit)` uses the kit's files.
  - The small-cut dark lockup in the line.
  - The full dark lockup as the giant sign-off, as wide as the content column. The typed giant's gradient sheen
    is gone, because the kit allows no effects on the logo.
- **Still typed in Fraunces** on the other four pages:
  - the footer's small wordmark
  - the giant footer wordmark on Pulse and Premiere
  - Premiere's running ghost words

  The brand film opens and closes on the kit's stacked logo since b1ae71e, over the reel wall since ef0dd7e, with a 4.56 s opening since 877347d (see
  `video/README.md`), on every page that plays it.
- **Published links:** they still show the old logo until republished. The host sets its own tab icon, so the
  favicon shows only when the folder is served.

## socialstream.hu (2026-11-12)

Aurora Mix is the page going live on https://socialstream.hu, hosted by Pulse CRM. Pulse serves an uploaded
folder exactly as it is, at the domain root: an agency admin uploads it as a ZIP for the domain under
Settings → Domains, and a new upload replaces the old version in one step. A folder's `index.html` is served at its
address with a trailing slash (`/rolunk/`; `/rolunk` redirects there), and Pulse keeps some first path segments for
itself (`p`, `form`, `book`, `fonts`, `socialstream` and more: `tools/site.mjs` lists them and stops on one).
`node tools/site.mjs` writes one such folder per domain (since 2026-11-26, the founder: "Spanish site on .es"):
`dist/site/` for https://socialstream.hu (Hungarian and English) and `dist/site-es/` for https://socialstream.es
(Spanish), each with its own ZIP (`dist/site.zip`, `dist/site-es.zip`). `site/pages.mjs` holds the two origins
(`ORIGINS`, `DOMAINS`); a page's address in a language is that language's origin plus its path, and the language
switch, the alternates, the sitemaps and llms.txt link across the two domains with full addresses. Each folder:

- Since 2026-11-16 the site has 24 pages (phase 2 of the Claude Docs doc "SocialStream SEO, AEO and subpage plan"),
  each in one language: Hungarian at the root of socialstream.hu, English under its `/en/`; since 2026-11-18 also
  Spanish, under socialstream.hu's `/es/` until v20 and at the root of socialstream.es since 2026-11-26
  (`/servicios/…`, `/casos-de-exito/…`, `/sobre-nosotros/`, `/auditoria-gratuita/`, `/preguntas-frecuentes/`,
  `/contacto/`), 19 pages in each language. The home page (`/`, `/en/`, socialstream.es's `/`) is Aurora Mix itself;
  the others are the services page and the six services (`/szolgaltatasok/…`, `/en/services/…`), About us
  (`/rolunk/`), the free audit (`/ingyenes-audit/`), the questions (`/gyik/`, with the FAQPage data) and contact
  (`/kapcsolat/`), each at `<address>/index.html`. Every page has its own title and description, its canonical
  address, the hu / en / x-default alternates, share tags with `assets/og-image.jpg` (1200 × 630) and structured
  data (the organisation and the site; the page with its breadcrumb; the service, the team, the questions, the film as
  the page shows them). The home page keeps its title "SocialStream · Interest media ügynökség" and its description
  until the founder approves the doc's drafts. The case studies (the hub, four anonymous cases, FlyX Tenerife and
  Prof Enzo) are live since v13 and v15; the audience pages, `/en/tenerife/` and the legal pages wait for the
  founder's facts (`site/pages.mjs` lists what is left out).
- `robots.txt` (every crawler allowed, the AI crawlers named), `sitemap.xml` (every page with its alternates) and
  `llms.txt` (the doc's draft with the pages' addresses; Pulse serves the folder's own instead of its generated one).
- The pages' own files (`base.css`, `mix.css`, `site.css`, `ss.js`, `kit.js`, `logo-anim.js`, `reels.js`), linked
  from the root, and only the assets they use. The brand film's cuts that `kit.js` picks between for Mix
  (`hero-1080` for the opening on a wide screen, `hero-v-720` in the card and on phones; Hungarian, English `-en`
  and Spanish `-es`) are not in the package since v18: Pulse's Media Storage holds them, each page names its own
  language's two by their address there (`site/films.mjs`, `data-src-w` and `data-src-v` on the film), and a cut
  not stored yet travels in the package as before. Mix never asks for `hero-540`, so it stays out of the package
  (since 2026-11-16, when the 59 s sizzle became the film).
- The logo kit's web icons at the root, where the page's head and the manifest ask for them.
- `404.html` in the domain's language (every link in it starts at the root, so it works at any depth; it links
  the other domain's home too), `robots.txt` and `sitemap.xml` (the domain's own pages, with alternates on both).
- The Spanish film cuts are named on socialstream.es (`https://socialstream.es/m/<id>.mp4`): Pulse serves Media
  Storage on every domain of the sub-account (checked: Range requests answer 206 there).
- The old Spanish addresses (`socialstream.hu/es/…`) are not in the .hu folder any more; Pulse's URL Redirects (exact
  paths, one row each) send each of the 20 to the same page on socialstream.es. A file in the ZIP wins over a
  redirect, so the redirects act only once the .hu ZIP without `/es/` is live, and v20 brings the files back.

It writes real files only (no symlinks), and stops if a file a page names is missing, a page carries an em dash or
another language's words (or forints on a Spanish page), a top-level name is one of Pulse's own paths, or the
upload breaks Pulse's limits (its `services/page-zip.js`: the ZIP up to 60 MiB, 1,500 entries, 250 MiB unpacked; the
build zips `dist/site` into `dist/site.zip` and measures it). On 2026-11-12 it was 59 files and 18.8 MB; on 2026-11-15, with the new palette and the remade film, 59 files and 19.8 MB (`socialstream-site-v4.zip`); v10 (the sizzle, one page) 87 files and 55.5 MB; on 2026-11-16 with the 24 pages, 112 files and 56.3 MB; on 2026-11-18 with the film's sound and the Spanish
pages, 146 files, 60.4 MB unpacked and a 58.7 MiB ZIP; the films were 55.9 MB of it, and a Spanish pair would not
fit. So since v18 (the Spanish film) all six cuts live in Pulse's Media Storage (the founder's choice, 2026-11-18) and
the package is 142 files, 7.2 MB unpacked and a 5.52 MiB ZIP. `tools/og.mjs` renders the share
image from `tools/og.html`: the logo, the claim and three of their reels on the night blue.

To update the live sites: change the page, `node build.mjs mix`, `node tools/site.mjs`, run the checks under Run,
then upload `dist/site.zip` for socialstream.hu and `dist/site-es.zip` for socialstream.es in Pulse (each domain has
its own card under Sites → Websites).

**Speed (2026-11-23, v20).** A speed report (seodiagnozis.hu) gave the home page a layout shift of 0.82 and a
largest paint of 5.0 s on its phone test. Both came from the opening:
- **The jump.** `.mx-open` is `display: none` until `kit.js` adds `is-sheet` or `is-morph`. On a phone the first paint
  showed the panel at the top; then `kit.js` arrived and the 100svh opening pushed the panel to the screen's foot, a
  shift of 0.78. Since v20, one line of script under the section's tag adds the class by `kit.js`'s own rule
  (reduced motion: none; `data-seq` matching: `is-morph`; otherwise `is-sheet`) before the first paint. `kit.js`
  then finds the class already set.
- **The largest paint.** It was the card's still, which landed after about 6 s on a slow phone because two copies of
  the same frame were downloading (the opening took the 1080 file, the card the 720 one). Now the card asks for the
  opening's size on phones, so one file serves both. The opening's still carries `fetchpriority="high"`.
- **Measured** on Lighthouse's phone profile (412 x 823 at 1.75x, 562.5 ms RTT, 1.47 Mbps, CPU x4), three runs each,
  the page served the same way and everything else from socialstream.hu:
  - layout shift: 0.776 before, 0.001 after;
  - Chrome's largest paint: about 6.1 s before, about 1.0 s after;
  - the full-screen still: about 6.7 s to arrive before, about 5.3 s after.
- **Why the largest paint fell so far.** Chrome does not count an image that fills the whole screen (it treats it as
  a background), so the largest paint is now the first screen's text.
- **Measuring trap.** Under phone emulation Chrome flags the old shift as following input (the viewport's resize
  counts as input for 500 ms), so a sum that drops input-flagged shifts reads 0. Lighthouse counts it.
- **How it was measured.** The scratch script lives outside the repo: Playwright with PerformanceObserver for
  `layout-shift` and `largest-contentful-paint`.

Before launch (2026-11-12):

- **Mail: done.** hello@socialstream.hu, which the audit form and the contact link write to, is a free Google
  Workspace alias of Olivér's account. socialstream.hu is a verified secondary domain with MX and SPF records at
  Rackhost. Email signing (DKIM) is on since 2026-11-15 (TXT google._domainkey).
- **Fonts: open.** The page loads Sora, Inter, Instrument Serif and Fraunces from Google Fonts, which sends each
  visitor's IP address to Google. Serving them from the site is waiting for the user's decision.
- **Film: the sizzle (2026-11-16).** The founder sent Prof Enzo's real views for it (9.8M+) and asked to put it live;
  asked where, they chose to have it replace the film everywhere: the opening, the card and phones, muted. It is
  `video/sizzle/` (59.4 s, 1485 frames, cut to the music; the video session's handover is in the shared notes).
  `sh tools/hero.sh <master-wide> <master-tall> [-en] [poster s]` makes the site's cuts from its four masters (wide
  and upright, Hungarian and English, all on one clock): `hero-1080`, `hero-v-720` and `hero-540` (the other
  concepts' smaller frames), silent, and the posters at 2.6 s, where the logo stands whole on the wall (no words, so
  one pair serves every language; since v19 also at the masters' full size, `hero-poster-1920.jpg` and
  `hero-v-poster-1080.jpg`, for sharp screens and for Low Power Mode, where the still stays until the first touch). The upright cut is its own layout, not a crop, so in the card the two dissolve into
  each other. After its first play the film loops from 3.2 s (`data-loop` in `parts.mjs`, `kit.js`): the sizzle opens
  and ends on the logo, and a loop to 0 showed the logo twice within five seconds.
- **Film: v5, "Through the phone" (2026-11-15).** Until 2026-11-16 the site played `video/film/` v5: one moving camera through the
  logo's S, the claim, a stream of their reels and into the phone (35.4 s), in Hungarian and in English; the page's
  language picks the film. Before it, the remake in the site's look (32.12 s, the logo animation first). Before that, the title card was re-cut with the new logo (b1ae71e), then made longer, with the logo on a
  soft night band over the moving reel wall (ef0dd7e), and its opening shortened to 4.56 s (877347d: 774 frames,
  30.96 s, the same timeline in both cuts). The
  opening's shrink now ends at 0.56 of the scroll, so the two cuts line up while they crossfade (66918b5).

## The first steps, the tracking and the cookie banner (2026-12-10)

The owner's direction: the Hungarian pages lose the 30-minute audit to two smaller first steps, tested half and half,
a pop-up offers a free download, and every page of socialstream.hu gets the Meta pixel and the Google tag behind a
cookie banner (the pixel is switched off for now: going-live item 4). Since the same day the English pages and socialstream.es have the same two halves in their own words
(`site/quiz-en.mjs`, `site/quiz-es.mjs`, `VIDEOS` in `site/first.mjs`), without the pop-up and the guide (there is no
English or Spanish download); socialstream.es loads no tracking, so it has no banner. The words are the marketing
session's assets; COPY.md lists them and the few changes.

- **The two first steps** (`site/first.mjs` writes them, `first.js` runs them): A, the 5-minute video audit (a link, an
  email and a consent box; we send back a short screen recording, no call), and B, the quiz with an instant score
  (`site/quiz.mjs`: 7 questions, 0 to 21 points, three bands, the three weakest answers' fixes by the asset's rule,
  unlocked with an email and a consent box, then the band's offer: the free guide, the video audit's form opened under
  the result, or the sub-account's "Discovery Call"; in English and Spanish the lowest band offers the video audit and
  the newsletter box instead of the guide). They replace Mix's offer section at the end of every page, in every language
  (`mix.main({ offer })`, `offer(l)` in `site/templates.mjs`), and the form on the free-audit page's first screen, where
  the video half also gets its three steps and four questions. The words a page needs travel in its `SS_FIRST` config
  (`firstCfg(l)`) and the quiz's JSON, so `first.js` is one file for all three languages.
- **The split**: one line of script in the head picks before the first paint. `<html data-step>` is the half shown
  (`?lepes=video|kviz`, else the `ss_step` cookie, else 50/50 at random; `first.css` shows `.ss-only-video` or
  `.ss-only-quiz`, video with no script). `data-step-arm` is the half the visitor counts for: the cookie, else this
  visit's coin toss; a `?lepes` link shows a half without changing anyone's arm. The arm is kept in `ss_step` only while
  the visitor allows statistics. socialstream.es has no banner and stores nothing (not even the pop-up's `ss_pop`:
  `firstCfg` `pop`), so there the half is drawn again on every page, and its halves compare only by Pulse sign-ups
  (each lead carries the half it signed up in). Every lead carries "arm (how)" into Pulse ("quiz (random)", "video (kept)",
  "none (link, shown: quiz)"), and every Analytics event `first_step` (the arm, or "none"), `step_shown` and `step_how`,
  so the halves compare by sign-ups (Pulse: the video form against the three quiz forms) and by rate (Analytics:
  `first_step_view`, `quiz_start`, `quiz_complete`, `quiz_gate`, `generate_lead`, `quiz_offer_click`,
  `newsletter_signup`).
- **The forms go to Pulse**, which serves this site: `first.js` posts to `/api/public/forms/<id>/submit` on the same
  address, with Pulse's spam check solved in the background (its own ALTCHA solver, copied in) and the page's address
  without its query (the utm tags go in `source`; ad click ids stay out). Sixteen Pulse forms, made by
  `tools/pulse-setup.mjs` with the field ids `first.js` sends. In Hungarian six: the video audit, one quiz form per
  band (each its own result email; only a high score alerts the team), the guide, and the newsletter ("news", only when
  its box is ticked, so its consent record and the `hirlevel` tag mean exactly that). In English and Spanish five each,
  the same without the guide (`video_en`, `quizLow_en` … `news_es`): named "Weboldal EN: …" / "Weboldal ES: …", with
  the Hungarian field names and source values so every lead lands in the same custom fields, tagged `en` or `es`, their
  emails in their language (the Spanish linking to socialstream.es), and the team's alerts marked (EN) or (ES). No visitor's words reach anyone else by
  email: the replies are fixed text, the video confirmation doesn't repeat the link, and the quiz email merges only
  radio answers Pulse checks against `site/quiz.mjs`'s lists (the score, each fix's title and text); the page takes one
  bare address (no display name or list, which would put a visitor's words in a To line).
  The setup reads every form back and stops if Pulse cut a word. The ids, the pixel, the Google
  tag, the booking page, the privacy notice, the guide, `videoDays` and `company` (one line per language) are in
  `site/first-config.mjs`; a missing or `TODO` form id (all sixteen by name, `FORM_KEYS`) or company line (`LANGS`)
  stops a live build, and the build also stops on a [placeholder] left in a page's words.
- **The pop-up** (`popup()`, `first.js`): the free guide "Az első másodperc" (`assets/az-elso-masodperc.pdf`, printed
  from `tools/guide.html` with Chrome, the command is in the file), sent to any address, with the newsletter as a
  separate unticked box. Once a page, after 30 s, past 60% of it or on a computer's mouse leaving at the top, never over
  the cookie banner; closed, it stays closed 14 days (localStorage `ss_pop`), and never again after any sign-up.
- **The cookie banner** (`consent.js`): Pulse's own banner, copied because Pulse serves an uploaded site's files as they
  are and puts its banner only on its own pages; the site's night blue, the `pulse_consent` cookie of the SocialStream
  sub-account, and saving a choice clears the cookies of every kind it refuses (or no longer asks about). The Google tag
  (`G-TQ19S4WB5J`) waits in `<template data-pulse-consent="statistics">`, with Google's Consent Mode signals, and loads
  only after a yes. The Meta pixel is switched off for now (going-live item 4); switched on, it waits in `"marketing"`
  with its automatic events off (`fbq('set', 'autoConfig', false, …)`), and the banner then asks about marketing too. Not yet so for the fonts: every page loads Sora, Inter, Instrument Serif and Fraunces from Google Fonts
  (`parts.mjs`, shared with the concepts and socialstream.es), which shows Google the visitor's address before any
  choice. Self-hosting them is a go-live item (Inter is in Pulse's own bundle, Instrument Serif in the canvas-design
  skill's fonts; Sora and Fraunces are a download).
  Checked on the preview on 2026-12-10: before a choice no Google Analytics or Meta request; "Reject all" removed old
  `_ga` and `_fbp` cookies; after "Accept all" Analytics got `page_view` and `quiz_start` with the split's fields, and
  Meta only `PageView` (no button clicks, no email) while the quiz was answered.
- **Where the lead came from** (the owner's decision of 2026-12-10: every lead form passes its source to Pulse, so
  signed contracts count by channel): the video audit and the quiz's gate ask "Honnan hallottál rólunk?" (required, the
  audit's ten answers, a radio field in Pulse so it takes no others), and every form sends the first visit's source,
  medium, campaign and landing page, and the language, as hidden fields into custom fields (folder "Weboldal"). The first
  visit is kept in localStorage `ss_first` only while the visitor allows statistics; otherwise the page's own source goes.
  The English and Spanish forms show the ten answers translated and send the Hungarian value (`HEARD` in
  `site/first.mjs`), so Pulse keeps one set of sources.
- **The legal pages, in three languages** (`site/privacy.mjs`, the audit's gate): privacy, cookies and the operator's
  details for each site language, written outside `site/pages.mjs` and linked from every footer (`footerLegal`).
  (`formNote`, a line under the English and Spanish audit form through `parts.mjs` `render({ note })`, shows nowhere
  since the first steps replaced that form.) Hungarian: the privacy draft from Pulse's template, its cookie section as `/suti-tajekoztato/`, and
  `/impresszum/` (Hütter Olivér egyéni vállalkozó). English (`/en/privacy/`, `/en/cookies/`, `/en/legal-notice/`) and
  Spanish (`/privacidad/`, `/politica-de-cookies/`, `/aviso-legal/`, Hologram Advertising OÜ) are templates for the
  lawyers' texts. Every [bracketed] part stops a live build.
- **The checks**: `lab/check.mjs` and `lab/sitecheck.mjs` turn the banner down and keep the pop-up closed; on every
  page with a first step `check.mjs` tests the half shown in the page's language (`FS`: the video audit's four error
  lines, or the quiz's 7 questions to its gate and the gate's two required answers), and `sitecheck.mjs` counts only the
  arrivals that are drawn (the other half never arrives) and leaves the legal pages out of the sitemap count.
  `check.mjs` leaves out the 404s of Pulse's own `/api/public/` paths (a touched form fetches the spam check's
  challenge), which a static lab server doesn't serve. They take Playwright from wherever `NODE_PATH` points (on this machine an npx cache has `playwright-core`).

**Preview** (never the owner's own Pulse folder: its `npm run seed` wipes the database, and other Pulse apps listen on
nearby ports, Pulse Social on 5190). The demo login is the clone's own (pulse-crm `server/seed.js`), given in the
environment:

```bash
git clone https://github.com/HBMOliver/pulse-crm <folder> && (cd <folder> && npm install)
node tools/pulse-preview.mjs <folder> 5391 <folder>/data/preview.db
PULSE_EMAIL=… PULSE_PASSWORD=… node tools/pulse-setup.mjs http://127.0.0.1:5391 --out dist/pulse-preview.json
SS_PREVIEW=dist/pulse-preview.json node tools/site.mjs
PULSE_EMAIL=… PULSE_PASSWORD=… node tools/pulse-setup.mjs http://127.0.0.1:5391 --out dist/pulse-preview.json --zip dist/site-preview.zip --zip-es dist/site-es-preview.zip
```

Then http://socialstream.localhost:5391/ is the site on that Pulse (its English at /en/) and
http://socialstream-es.localhost:5391/ socialstream.es: leads land in its "SocialStream" sub-account and its emails
print to the preview's output. `SS_CHECK=1 node tools/site.mjs` builds the live configuration into
`dist/site-check` for comparing, never for uploading.

**Going live** (each with the owner's yes):
1. The owner's decisions in `site/first-config.mjs`: `videoDays` (the video's working days) and `company` (the quiz
   email's company line: `hu`, `en` and `es`, each the operator of that language's pages, decision 11), and the
   sender's name if not "Olivér".
   The high band's booking page: the owner chose a new Pulse calendar; until it exists, `booking` points at the
   sub-account's existing "Discovery Call".
2. The legal pages' texts and [bracketed] details in all three languages (seats, register and tax numbers, hosts; the
   English and Spanish texts themselves), from the owner and the lawyers (brain/audit-2026-12/lawyer-brief.md), and the points
   for the lawyer in item 9's note. The notice and the impresszum are Hungarian only while the English pages are tracked too.
3. The fonts self-hosted (above), and the notice's Google Fonts row removed.
4. The Meta pixel is OFF (`metaPixel: null` in `site/first-config.mjs`, 2026-12-10, at the marketing session's request
   in line with the audit and the owner's "no paid ads until revenue allows"), until the owner decides. Off means no pixel
   code, a banner that asks only about statistics, and a privacy notice without Meta or marketing cookies. To switch it
   on, put his dataset id `1194451270207384` back, and turn automatic advanced matching off in Events Manager.
5. The forms in the live Pulse, in the SocialStream sub-account, whose id stays out of this repository: `SS_PULSE_LOC`,
   or `site/first-config.local.json` (git-ignored) as `{"pulseLoc": "loc_…"}` on the machine that builds the live site.
   `node tools/pulse-setup.mjs --print-live` prints a snippet for the owner's signed-in session (it refuses while a
   [placeholder], a `TODO` company line or the id is missing); the sixteen ids into `site/first-config.mjs`. Before the English and Spanish forms go live, a native speaker reads
   the new English and Spanish words (COPY.md, decision 80).
6. The welcome sequence (welcome-emails.md) built in Pulse for the `hirlevel` tag only, and DMARC for socialstream.hu
   before any newsletter goes out.
7. Optionally Pulse's own cookie banner switched on for the sub-account (Settings → Privacy, same categories, its `rev`
   copied into `consentRev`), so the booking page asks the same way and Pulse reads the same choice.
8. Rebase on `socialstream/team-of-three`, `node tools/site.mjs`, and the ZIP as before.
9. In Pulse itself (pulse-crm, the owner's to change), before the forms go live: the data review's points of
   2026-12-10, kept out of this repository in the sessions' private hand-over note (first-steps-tracking.md). And the
   booking page shows in the sub-account's language (English), to Hungarian and Spanish visitors too.

## Run

```bash
node build.mjs
node ../../../.claude/skills/scroll-craft/scripts/serve.mjs --root . --port 4560
node lab/check.mjs
node tools/artifact.mjs
BASE=http://localhost:4560/dist/ node lab/check.mjs
node tools/site.mjs
node ../../../.claude/skills/scroll-craft/scripts/serve.mjs --root dist/site --port 4565
node ../../../.claude/skills/scroll-craft/scripts/serve.mjs --root dist/site-es --port 4566
BASE=http://localhost:4565/ ES_BASE=http://localhost:4566/ node lab/check.mjs index,site
node lab/sitecheck.mjs dist/site http://localhost:4565/ dist/site-es http://localhost:4566/
ES_BASE=http://localhost:4566/ node lab/soundcheck.mjs http://localhost:4565/
ES_BASE=http://localhost:4566/ node lab/herocheck-site.mjs http://localhost:4565/
ES_BASE=http://localhost:4566/ node lab/lowpower.mjs http://localhost:4565
```

The checks need `playwright-core` and Google Chrome (run them from a folder that has it). The fourth command
packages the pages, and the fifth runs the same checks on the packaged pages. The rest build the two domains'
folders, serve each as a domain root, run the page's checks on both and then `lab/sitecheck.mjs`, which takes a
folder and its address per domain: every file answers 200, the head, the alternates and links across the two
domains, no failed requests, console errors or other hosts besides Google Fonts and the films', the languages, and
each 404 page. `ES_BASE` is where the Spanish folder is served; the sound, film and Low Power Mode checks open the
Spanish home there.

## Measured (2026-11-11)

**Motion at rest.** Each test stopped once per screen height down the page and took two screenshots
1.2 s apart. A stop counts as moving when at least 1% of the screen changed. Stops past the end of the
page are not counted.

| Concept | Desktop, 1440x900 | Phone, 390x664 |
|---|---|---|
| Pulse | 6 of 15 | 12 of 31 |
| Premiere | 3 of 16 | 7 of 27 |
| Aurora | 3 of 14 | 11 of 29 |
| Studio | 3 of 12 | 7 of 28 |
| Aurora Mix | 10 of 16 | 17 of 28 |

On every page the first two screens keep moving: the film, running rows and floating cards. On Pulse
the services and the results move too, because their rows keep running. Each page's last call moves:
Studio's deck and Aurora's aurora.

Aurora Mix moves at many more stops than Aurora. Since 2026-11-12 it opens on the film itself, and the opening adds stops of its own. Its panels carry the aurora, the reel and tag rows keep running, and the reels close in on the statement. From the reviews down to the questions it is still quiet too.

On the first four pages, from "Kiknek" down to the questions, the sections are mostly still on a computer. In those sections the
floating objects, the problem blocks' own loops and Studio's slow team photos each change less than 1%
of the screen.

**Slow phone.** The test slowed the CPU 4x and used 9 Mbit/s with a 150 ms round trip, from a cold cache.
On every page the claim painted at about 0.7 s and the page loaded in 1.0 to 1.4 s. On Pulse,
Premiere and Studio the film started playing at 1.4 to 1.7 s. Aurora's film sits below its first
screen, so it starts when it is scrolled to.
