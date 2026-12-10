# SocialStream concepts: the copy

All the words live in `content.mjs`, Hungarian first and English after. Almost all of it is Daylight's
copy, already agreed. This file lists only what is new in the four concepts and still needs a yes.
There are no new numbers: the only figures on the pages are the real ones.

## NEW, to confirm: the first steps, the free guide, the cookie banner and the privacy notice (2026-12-10)

The owner's direction (2026-12-09 and 2026-12-10): the 30-minute audit is too big an ask, so the Hungarian pages offer a
smaller first step instead, half the visitors the 5-minute video audit and half the quiz with an instant score; a pop-up
offers a free download; the Meta pixel and the Google tag go on every page behind a cookie banner. Since the same day the
English pages and socialstream.es have the two halves too, in their own words ("English and Spanish" below); the pop-up
and the guide are Hungarian only. The Meta pixel stays switched off (`metaPixel: null` in site/first-config.mjs) until the
owner answers, so the banner asks only about statistics.

**Whose words.** The video audit, the quiz, the pop-up, the guide and the emails are the marketing session's assets, word
for word (SocialStream Content/brain/marketing/assets: video-audit.md, quiz.md, lead-magnet.md, welcome-emails.md,
2026-12-10). Where the words live here: `site/quiz.mjs` (the quiz), `site/first.mjs` (the video audit, the pop-up, the
sections), `first.js` (the few words drawn in the browser), `tools/pulse-setup.mjs` (the emails), `site/privacy.mjs`,
`tools/guide.html` (the PDF). The few changes, and why:

| Where | The asset says | Here | Why |
|---|---|---|---|
| Video audit, confirmation email | "Ezt a linket nézzük meg: [BEKÜLDÖTT LINK]" | Dropped; "Egy emberünk végignézi a linket, amit küldtél, …" | Anyone can type anyone's address: the form must not mail a stranger a link of the sender's choosing |
| Video audit, emails | [X munkanap], [KÜLDŐ NEVE], [LEIRATKOZÁS LINK] | "[X] munkanapon" until the owner sets `videoDays`; signed "Olivér" as the quiz email is; no unsubscribe link (Pulse sends these replies as transactional, without one) | The owner's decisions; a live build and the live form setup stop while [X] is left |
| Quiz email, fix texts | Each fix's text | The same, except "Mérés" basic fix without its first sentence | Pulse keeps 200 characters of an allowed answer; the email may only contain allowed answers (see the first row) |
| Quiz, a slot that scored 3 | "Tartsd így, és nézd meg havonta." | The area's name, then that line ("Mérés", "Első lépés" …) | A perfect score would print the same line three times |
| Quiz email footer | Newsletter yes/no sentences, [CÉGADATOK] | The yes/no sentences dropped (Pulse can't choose between them); [CÉGADATOK] is `company` in site/first-config.mjs | Pulse's emails have no conditions |
| Quiz, lowest band | "Ha szólunk, amikor kész van, pipáld be lent." | The newsletter box under the offer when it wasn't ticked at the gate, with "Feliratkozom" and "Köszönjük, feliratkoztál a hírlevelünkre." / "A feliratkozás most nem sikerült. Próbáld újra később." (new words) | The asset asks for a box "below" |
| Pop-up | One box: the guide and the newsletter together ("Hozzájárulok, hogy a SocialStream elküldje nekem az útmutatót e-mailben, és időnként marketing tippeket …") | The guide goes to any address; the newsletter is a separate, unticked box with the quiz's newsletter sentence | A download that needs newsletter consent is consent that isn't free (GDPR Art. 7(4); the data review of 2026-12-10) |
| Guide reply | Welcome email 1 ("Itt van, amit kértél") | Email 1 without its subscription paragraphs | It promises five emails over ten days; that sequence isn't built yet, and a guide-only address isn't subscribed |
| Guide PDF, the close | The 30-minute audit's sentence and link | The video audit's headline and subtitle, linked to /ingyenes-audit/?lepes=video; the last small line says only newsletters carry an unsubscribe link | The lead-magnet asset's own note: swap them once the video audit is live |

**Changed Hungarian words** (`patchFirst` in `site/first.mjs`, page texts in `site/pages.mjs`; the English and Spanish
below):

| Where | Was | Now |
|---|---|---|
| The ticks (first screens, contact) | Ingyenes · 30 perc · Kötelezettség nélkül | Ingyenes · Hívás nélkül · Kötelezettség nélkül |
| Step 01, Audit | Ingyenes, 30 perces átvilágítás. Megnézzük a kampányaidat… | Ingyenes, hívás nélkül. Megnézzük a hirdetésedet, a tartalmadat vagy a landing oldaladat, és megmutatjuk, hol folyik el a pénz. |
| The free-audit page's heading | 30 perc, ami megmutatja, hol hagysz pénzt az asztalon. | Pár perc, ami megmutatja, hol hagysz pénzt az asztalon. |
| Its title and description | Ingyenes 30 perces marketing audit · … | Ingyenes marketing audit, hívás nélkül · SocialStream / Ingyenes audit, hívás nélkül: megmutatjuk, hol folyik el a pénz a hirdetéseidben, a tartalmadban vagy a funneledben, és mit javítanánk elsőként. |
| FAQ: Mennyi ideig tart? | 30 percig. | Neked pár perc. Nincs hívás, és nem kell időpontot egyeztetni. |
| FAQ: Mi történik, miután elküldöm? | …egyeztetünk egy időpontot a 30 perces auditra. | E-mailben kapod meg az eredményt. Ha utána beszélni szeretnél, az már a te döntésed. |
| FAQ: Mit kapok az audit végén? | Átnézzük a kampányaidat… | Őszinte választ arra, hol folyik el a pénz a hirdetéseidben, a tartalmadban vagy a funneledben, és mit javítanánk elsőként. Még mielőtt bármit fizetnél. |
| Contact page | …jelentkezz az ingyenes 30 perces auditra… | …kérd az ingyenes auditot… / A legegyszerűbb, ha kéred az ingyenes auditot: hívás nélkül, pár perc alatt. |
| Growth strategy page | Kezdd az ingyenes 30 perces audittal. | Kezdd az ingyenes audittal. |

**A: the 5-minute video audit** (video-audit.md, sections 1 to 4). Section: "Ingyenes videós audit" / "Küldj egy linket.
*Kapsz egy videót*, hogy mit javíts." / the subtitle / the three "Mit kapsz" points / Hossz Kb. 5 perc · Ár Ingyenes ·
Hívás Nincs / "A videó nem kötelez semmire. Ha utána együtt dolgoznánk, tudd: havonta legfeljebb két új partnert
vállalunk." / the trust line "300M+ Ft kezelt büdzsé 2022 óta. …". The free-audit page adds, for this half, the three
steps ("Hogyan működik", heading "Három lépés, *hívás nélkül*." is new) and the four questions. The form: "Link, amit
megnézzünk" (with its help line), "E-mail cím, ahová küldjük", the consent box (required, Pulse records it), "Kérem a
videót", "Nem küldünk reklámlevelet ebből a kérésből. Csak a videót és egy esetleges kérdést."; the error lines and the
thank-you screen as written, the case studies linked. Not used on the page: "Kinek való / Kinek nem való" (the site
doesn't say who the video audit is for). The team gets "Új videós audit kérés a weboldalról".

**B: the quiz** (quiz.md): the 7 questions, their points, the three bands, the fix library and its tie order, the
offers, the gate, the result email, all as written (`site/quiz.mjs`). The section around the box: "Ingyenes kvíz" /
"Posztolsz, hirdetsz, de *nem tudod, mi működik*?" / "Válaszolj 7 rövid kérdésre." · "Kapsz egy pontszámot 0 és 21
között, és a három dolgot, amit először javítanál." · the self-assessment line / Kérdés 7 · Pontszám 0–21 · Ár Ingyenes.
New small words: "1. kérdés a 7-ből", "Vissza", "Vissza a kérdésekhez", "Újrakezdem". The middle band's button opens the
video audit's form right under the result (the email filled in); the high band's books the Discovery Call; the lowest
band's downloads the guide. A high score also alerts the team ("Magas kvíz pontszám a weboldalon").

**The newsletter**: one sentence, the quiz's optional box ("Szeretnék hírlevelet kapni a SocialStreamtől marketing
tanácsokkal, és értesítést arról, ha a készülő kurzus elindul. Bármikor leiratkozhatok, egy kattintással."), unticked,
on the quiz's gate, under the lowest band's offer and in the pop-up. Ticked, it sends the address to its own Pulse form
("Weboldal: hírlevél"): the consent record and the "hirlevel" tag exist only then. No email goes out from it: the
welcome sequence (welcome-emails.md) is the owner's to build and switch on in Pulse, for the "hirlevel" tag only.

**The pop-up** (lead-magnet.md): "Ingyenes letöltés" / "Az első másodperc dönt. Itt a nyitások tára." / the two lines /
"E-mail-címed" / the newsletter box / "Kérem az ingyenes útmutatót" / "Nem küldünk spamet. Csak az e-mail-címedet
kérjük. Részletek az adatkezelési tájékoztatóban." Sent: "Elküldtük. Nézd meg a bejövő leveleid között, és a Promóciók
vagy Spam mappát is, ha nem látod." / "Itt azonnal is letöltheted:" / "Letöltöm (PDF)". It opens once, after 30 seconds,
past 60% of a page, or when a computer's mouse leaves at the top; never over the cookie banner; closed, it stays closed
for 14 days, and after any sign-up for good.

**The guide** (`assets/az-elso-masodperc.pdf`, 9 pages, from `tools/guide.html`): "Az első másodperc", lead-magnet.md
sections 1 to 5 as written (the close changed as in the table). Its facts are the site's: 2022, 300M+ Ft, Tenerife and
Budapest, the experience centre's 69K reel (the FlyX case, unnamed as the asset has it), two new partners a month.

**The emails** (Pulse forms, plain text): video audit "Megkaptuk a linkedet"; quiz "Az eredményed: {score} a 21-ből" (one
form per band: the band's name, text and offer are fixed, the score and the three fixes are merged from allowed answers);
guide "Itt van, amit kértél" (with the PDF link). Still to decide (the assets ask too): the sender's name ("Olivér,
SocialStream" or "SocialStream"), the working days, the company line.

**The cookie banner** (`consent.js`, Pulse's own banner and words): "Sütiket használunk", Összes elfogadása · Összes
elutasítása · Beállítások; on the English pages Pulse's English words ("We use cookies", Accept all · Reject all ·
Settings). socialstream.es loads no tracking, so it has no banner. The footer's links: the legal pages, below.

**The privacy notice** (`/adatkezelesi-tajekoztato/`, a DRAFT from Pulse's template): every [bracketed] part is the
owner's to fill in, and a lawyer should read it; the live build stops until none is left.

**Where the lead came from** (the owner's decision of 2026-12-10, every lead form passes its source to Pulse; the
audit's report 09, H4): "Honnan hallottál rólunk?", required on the video audit and the quiz's gate, "Válassz…" and the
audit's ten answers: Instagram · TikTok · Facebook · Facebook-csoport · LinkedIn · YouTube · Google · ChatGPT vagy más AI ·
Ajánlás · Egyéb (Pulse accepts only these). Error (new): "Válaszd ki, honnan hallottál rólunk." Hidden, on every form:
the first visit's source, medium, campaign and landing page (kept only with consent to statistics) and the language.
The English and Spanish forms show the same ten answers translated and send the Hungarian value, so Pulse keeps one set
of sources (the parent session's decision of 2026-12-10; the assets' own lists are not used). New, for the native
reviewer: Instagram · TikTok · Facebook · Facebook group · LinkedIn · YouTube · Google · ChatGPT or another AI · A
recommendation · Other / Instagram · TikTok · Facebook · Grupo de Facebook · LinkedIn · YouTube · Google · ChatGPT u otra
IA · Me lo recomendó alguien · Otro. The question and its error are the quiz assets': "Where did you hear about us?",
"Please tell us where you heard about us." / "¿Cómo nos conociste?", "Elige una opción", "Elige una opción para
continuar."; the English "Choose…" is new (the asset writes "[choose one]").

**The legal pages, in three languages** (the audit's gate: nothing that collects data goes live before them). They are
templates: the operators are the owner's decision 11 (socialstream.hu, its English pages too: Hütter Olivér egyéni
vállalkozó; socialstream.es: Hologram Advertising OÜ), and the texts come from the owner and the lawyers
(brain/audit-2026-12/lawyer-brief.md). Every open detail is in [brackets], a draft line tops each page, and the live build
stops while any is left.
- Hungarian (socialstream.hu): "Adatkezelési tájékoztató" (the draft from Pulse's template), "Süti-tájékoztató" (the
  notice's own cookie section on its own page) and "Impresszum": "A weboldal üzemeltetője: Hütter Olivér egyéni
  vállalkozó", "Székhely", "Nyilvántartási szám", "Adószám", "E-mail", "Telefon", "Tárhelyszolgáltató", then "Az
  adatkezelésünkről az adatkezelési tájékoztató szól."
- English (socialstream.hu/en/): "Privacy notice" (the controller line, "[The English privacy notice, as approved by the
  lawyer.]", "Until it is ready, the Hungarian privacy notice applies."), "Cookie notice", "Legal notice" (the same rows
  in English: "Hütter Olivér, sole trader (Hungary)"). Draft line: "DRAFT. A lawyer must check it before it goes live. The
  parts in [square brackets] are still to be filled in."
- Spanish (socialstream.es): "Política de privacidad" (responsable: Hologram Advertising OÜ), "Política de cookies",
  "Aviso legal" (titular, domicilio, registro, NIF-IVA, correo, teléfono, alojamiento). Draft line: "BORRADOR. Debe
  revisarlo un abogado antes de publicarse. Las partes entre [corchetes] están pendientes."
- Every footer: HU "Adatkezelési tájékoztató · Süti-tájékoztató · Impresszum · Süti-beállítások"; EN "Privacy notice ·
  Cookie notice · Legal notice · Cookie settings"; ES "Política de privacidad · Política de cookies · Aviso legal" (no
  banner on socialstream.es yet, so no settings link).
- The line under the English and Spanish audit form ("We use these details only to reply to you. More in our privacy
  notice." / "Solo usamos estos datos para responderte. …") is no longer shown: no page has that form since the English
  and Spanish first steps, which carry their own consent sentences.

**English and Spanish** (2026-12-10): the same two halves on socialstream.hu's English pages and on socialstream.es, the
marketing session's assets word for word (quiz-en.md, quiz-es.md, video-audit-en.md, video-audit-es.md). Where the words
live: `site/quiz-en.mjs`, `site/quiz-es.mjs`, `VIDEOS` in `site/first.mjs`, `INTL` in `tools/pulse-setup.mjs` (the
emails). The changes, and why:

| Where | The asset says | Here | Why |
|---|---|---|---|
| The source question | Its own list of answers | The Hungarian ten, translated, sending the Hungarian value (above) | One set of sources in Pulse (the parent session's decision) |
| The source question on the English video audit | Optional (video-audit-en.md: "Required: no") | Required, as in Hungarian and in the other three assets | Every lead form passes its source to Pulse (the owner's decision of 2026-12-10; the audit's H4) |
| The source question's error on the Spanish video audit | "Elige una opción." | The quiz's "Elige una opción para continuar." | One error line per language for the same question on both forms |
| Quiz, lowest band | The free download | The video audit's button and, unless ticked at the gate, the newsletter box with "Sign me up" / "Suscribirme" | There is no English or Spanish download; the asset's own rule: take that offer out and use the free audit page |
| Quiz email, lowest band | The download link | The band's newsletter lines, then the video audit's sentence and link | The same |
| Video audit, confirmation email | The link repeated | Dropped | As in Hungarian |
| Quiz email, the Measuring fix's text | The text | Without its first sentence; the Spanish also without "además" | Pulse keeps 200 characters of an answer (the Spanish was 202) |
| Quiz email footer | Newsletter yes/no lines, [COMPANY DETAILS] / [DATOS DE LA EMPRESA], an unsubscribe link | The yes/no lines and the unsubscribe link dropped; the company line is `company.en` / `company.es` in site/first-config.mjs; the privacy notice linked | As in Hungarian |
| The trust line, the booking email | €820K+ since 2022 | The figure as the site has it, with the assets' wording: "(mostly in Hungary)" in the English trust line; the English booking email says the track record "was earned in Hungary", the Spanish that most published cases "se consiguieron en Hungría"; the Spanish trust line has no such label, as its asset | The parent session: the figure stays until the owner decides |

The Spanish trust line keeps its asset's "820K+ €", as this branch's Spanish home page writes it; the booking email's
"más de 820.000 €" is the asset's own. When this branch meets socialstream/audit-content, which writes the site's Spanish
figures as "820.000+ €", the trust line should follow that format (the figure itself stays until the owner decides).

Taken as written: the questions, points, bands, fix library, offers, gate, thank-you lines (the English only has them in
its asset: "Thank you. Here is your result." and "Want to do it again?"), the video audit's section, form, errors and
thank-you screen. The team alerts say which language: "Új videós audit kérés a weboldalról (EN)" / "(ES)", "Magas kvíz
pontszám a weboldalon (EN)" / "(ES)". In Pulse, the forms are "Weboldal EN: …" and "Weboldal ES: …", with the Hungarian
field names and the tags "en" or "es".

New words, for the native reviewer (none in the assets):
- The quiz on screen: "Question {i} of {n}" · "Back" · "Back to the questions" · "Retake the quiz" / "Pregunta {i} de
  {n}" · "Atrás" · "Volver a las preguntas" · "Repetir el quiz".
- The newsletter: "Sign me up", "Thank you, you are signed up for our newsletter.", "Signing up did not work just now.
  Please try again later." / "Suscribirme", "Gracias, ya estás suscrito a nuestra newsletter.", "La suscripción no ha
  funcionado ahora. Inténtalo de nuevo más tarde."
- The 30-minute audit's words, changed (`patchFirst`; the Spanish in `site/es-words.mjs`):

| Where | Was | Now (English / Spanish) |
|---|---|---|
| The ticks | 30 minutes | No call / Sin llamada |
| Step 01, Audit | A free 30-minute review. We look at your campaigns, … | Free, no call. We look at your ad, your content or your landing page and show you where the money leaks. / Gratis y sin llamada. Miramos tu anuncio, tu contenido o tu landing page y te enseñamos dónde se escapa el dinero. |
| The free-audit page's heading | 30 minutes that show where you're leaving money on the table. | A few minutes that show … / Unos minutos que muestran dónde estás perdiendo dinero. |
| Its length | 30 minutes | A few minutes / Unos minutos |
| Its title and description | Free 30-minute marketing audit · … | Free marketing audit, no call · SocialStream / A free audit with no call: we show you where the money leaks in your ads, your content or your funnel, and what we would fix first. (Spanish: "Auditoría de marketing gratuita, sin llamada", "Una auditoría gratuita sin llamada: …") |
| FAQ: How long does it take? | 30 minutes. | A few minutes of your time. No call, and no appointment to arrange. / Unos minutos de tu tiempo. Sin llamada y sin concertar una cita. |
| FAQ: What happens after I send it? | We reply to your email and set a time for the 30-minute audit. | You get the result by email. If you want to talk after that, that is your call. / Recibes el resultado por email. Si después quieres hablar, tú decides. |
| FAQ: What do I get from it? | We go through your campaigns, … | An honest answer on where the money leaks in your ads, your content or your funnel, and what we would fix first. Before you pay anything. / Una respuesta sincera sobre dónde se escapa el dinero … |
| Contact page | …apply for the free 30-minute audit… | …ask for the free audit… / The simplest way is to ask for the free audit: no call, a few minutes of your time. … (Spanish: "…pide la auditoría gratuita…", "Lo más sencillo es pedir la auditoría gratuita: sin llamada, …") |
| Growth strategy page | Start with the free 30-minute audit. | Start with the free audit. (Spanish: from the same sentence in es-words.mjs) |

## NEW, to confirm: a case page for every client, and cards of one length (2026-11-28)

The founder: every client card should open its own case study ("melyiknek mi volt a sztoria, és mit csináltam
velük"), and the cards' texts should be of one length (the property client's ran long beside two one-liners). Twelve
new case pages, each in Hungarian, English and Spanish (the Spanish not yet read by a native speaker); the words say
only what the founder's messages (2026-11-27 and 2026-11-28), the case-study PDF and the client's own review say.

| Page | Address (HU · EN · ES on socialstream.es) | Title (HU) |
|---|---|---|
| Hoofbútor | /esettanulmanyok/hoofbutor/ · /en/case-studies/hoofbutor/ · /casos-de-exito/hoofbutor/ | Hoofbútor: 28× ROAS egy bútor webshopnak |
| Karaja Makeup Hungary | …/karaja-makeup-hungary/ (all three) | Karaja Makeup Hungary: 15× ROAS a Google-on |
| Webshop, unnamed | /esettanulmanyok/forgalmi-kampany/ · /en/case-studies/traffic-campaign/ · /casos-de-exito/campana-de-trafico/ | Forgalmi kampány: 9× olcsóbb kattintás egy webshopnak |
| Realbeauty.hu | …/realbeauty/ (all three) | Realbeauty.hu: dupla bevétel az első hónapban |
| ZsM Sportruházat | …/zsm-sportruhazat/ (all three) | ZsM Sportruházat: 800 Ft egy okosóra-eladás |
| Tony Web Studio | …/tony-web-studio/ (all three) | Tony Web Studio: 200+ lead Facebook-hirdetésekből |
| The Church | /esettanulmanyok/husveti-kampany/ · /en/case-studies/easter-campaign/ · /casos-de-exito/campana-de-pascua/ | Húsvéti kampány 30+ országban és nyelven |
| Luxury real estate, unnamed | /esettanulmanyok/luxusingatlan/ · /en/case-studies/luxury-real-estate/ · /casos-de-exito/inmobiliaria-de-lujo/ | Luxusingatlan-cég: +130% lead ugyanannyi pénzből |
| Bridle Up Hope | …/bridle-up-hope/ (all three) | Bridle Up Hope: a marketingjük indulása Magyarországon |
| Rita’s Beauty Corner | …/ritas-beauty-corner/ (all three) | Rita’s Beauty Corner: weboldal és teljes marketing |
| Lunelle Aesthetics | …/lunelle-aesthetics/ (all three) | Lunelle Aesthetics: az eredeti weboldaluk |
| Dorombolda Cicahotel | …/dorombolda-cicahotel/ (all three) | Dorombolda Cicahotel: kezdőtőke az első hirdetésekből |

Each page: the client's card on the first screen beside the story (the lead), the client's own website for Rita's and
Lunelle (linked there, no longer from the card), "Mit csináltunk nekik?" / "What we did for them" ("Mit csinálunk
nekik?" where the work goes on: Hoofbútor, FlyX, Prof Enzo; "Mit csinált Olivér?" for the luxury real estate case,
the founder's own advice as a Meta Marketing Pro), the client's own review (Péter on Hoofbútor, Rita on Rita's),
their clips (ZsM's two smartwatch ads, Bridle Up Hope's clip), the services the work took, then three more cases (the
next ones in the same field, so every case is linked from another) and "Minden esettanulmány". The six earlier cases
gained a short "what we did" list too (door: Google Performance Max; hall: one B2B campaign on Meta, a short-term
project; watch: a holiday campaign; webinar: ads for their healthcare webinars).

Every case or client card now opens its case page, on the hub, the field pages, the website page and the case
studies page (all eighteen there, in the hub's order). The cards' lines are 80 to 130 characters in every language
(tools/site.mjs stops on one outside it): the long ones moved their detail to their pages (the property client's
dearest-campaign line, the traffic case's landing page view, the Church's consulting, Bridle Up Hope's list), the
short ones gained a fact from their own case (Tony's cost per lead, Rita's channels). The four result cases and
FlyX's and Prof Enzo's cards have a longer line in the grids only (cardD); the home page's stat cards keep theirs.

The founder's answers (2026-11-28): the property client will never agree to be named, so it stays the luxury real
estate company everywhere, address and structured data included; the Church's Hungarian name in the founder's form,
"Utolsó Napi Szentek Jézus Krisztus Egyháza" (English and Spanish keep the official names); Tony Web Studio's cost per
lead printed as the band the founder chose, 2500–3500 Ft (€6.84 to €9.58) in the best period, 2024; ZsM Sportruházat
is the ZS&M Smart brand, so its two smartwatch ads are shown on its page; Realbeauty.hu's, Tony's, ZsM's and
Dorombolda's ads ran on Facebook and Instagram.

Still thin, for the founder to add to if they like: Dorombolda, Lunelle, Realbeauty.hu and Tony (when, what the
problem was, a figure or a quote).

## LIVE since v22: the interest media page and the fields we work in (2026-11-27)

On "Explainer + industry pages" and "all 8 above" (2026-11-26), eight new pages, each in Hungarian, English and
Spanish. Built first as drafts (`SS_DRAFTS=1`), they are live since v22 (.hu) and v2 (.es), 2026-11-27 22:33 UTC, on
the founder's "all of our results". Every sentence restates what the site already says, plus the definition the
founder chose ("Feeds + what we make"); the questions are the FAQ page's own, word for word, and the reviews are the
home page's.

The definition (the explainer's first screen, its first question and its structured data):
"Az interest media olyan marketing, ami azoknak a feedeknek szól, amelyek azt mutatják az embereknek, ami érdekli
őket, nem csak azt, amit a követett fiókok posztolnak: videók, amiket végignéznek, és hirdetések, amik megtérülnek." /
"Interest media is marketing for feeds that show people what interests them, not just what the accounts they follow
post: videos people watch to the end, and ads that pay off."

| Page | Address (HU · EN · ES on socialstream.es) | Title (HU / EN) |
|---|---|---|
| Interest media | /mi-az-interest-media/ · /en/what-is-interest-media/ · /que-es-interest-media/ | Mi az interest media? Meghatározás és példák / What is interest media? Definition and examples |
| Kikkel dolgozunk / Who we work with | /kikkel-dolgozunk/ · /en/who-we-work-with/ · /con-quien-trabajamos/ | Kikkel dolgozunk? Területek, valódi esetekkel / Who we work with: fields, with real cases |
| Webshopok / Webshops | …/webshopok/ · …/webshops/ · …/tiendas-online/ | Webshopok: vásárlások Google és Meta kampányokból / Webshops: sales from Google and Meta campaigns |
| B2B cégek / B2B companies | …/b2b-cegek/ · …/b2b-companies/ · …/empresas-b2b/ | B2B cégek: ajánlatkérések Meta-kampányokból / B2B companies: quote requests from Meta campaigns |
| Webinárok és események / Webinars and events | …/webinarok-es-esemenyek/ · …/webinars-and-events/ · …/webinars-y-eventos/ | Webinárok és események: 105 Ft egy jelentkező / Webinars and events: €0.29 per registrant |
| Helyi szolgáltatók / Local services | …/helyi-szolgaltatok/ · …/local-services/ · …/servicios-locales/ | Helyi szolgáltatók: videó, social és hirdetés / Local services: video, social and ads from one team |
| Egészség és wellness / Health and wellness | …/egeszseg-es-wellness/ · …/health-and-wellness/ · …/salud-y-bienestar/ | Egészség és wellness: videók, oldalak, hirdetések / Health and wellness: videos, pages and ads |
| Turizmus és élmények / Tourism and experiences | …/turizmus-es-elmenyek/ · …/tourism-and-experiences/ · …/turismo-y-experiencias/ | Turizmus és élmények: reelek, foglalási rendszer / Tourism and experiences: reels and a booking system |

Each ends in " · SocialStream"; descriptions, headings and leads are in `site/pages.mjs`, the Spanish (40 new pairs,
not yet read by a native speaker) at the end of `site/es-words.mjs`.

"Kikkel dolgozunk" (who we work with), never "Kiknek dolgozunk" (who we work for): the founder's word, 2026-11-27.
It changed the live who section too (the home and About pages, out with the next upload): the eyebrow "Kikkel
dolgozunk" and the heading "Márkákkal, amelyek már működnek, és most *nőni akarnak*." (were "Kiknek dolgozunk" and
"Márkáknak, …"). The local services lead says "dolgozunk helyi szolgáltatókkal" / "we work with local services" /
"trabajamos con servicios locales" (were "-nak", "for", "para").

The clients the founder named for the pages (2026-11-27), with the results of the founder's case-study PDF
(~/Downloads/Esettanulmányok, vélemények.pdf, 7 pages: three reviews and seven cases with Ads Manager screenshots), as
cards. Since v24 (2026-11-28) the hub and every field page show the cases and the clients as one section, under the
results' eyebrow "Valódi ügyfelek · valódi számok" / "Real clients · real numbers": "Akikkel dolgoztunk." / "Who we
have worked with.", the case cards first, then the clients, each client with its own floating 3D object
(assets/c-*-mix.webp). The founder asked why these were two categories (2026-11-28): until then the field pages had
"Valódi esetek, valódi számok." and, apart, "Ügyfeleink" / "Akikkel még dolgoztunk.". The website service page keeps
"Ügyfeleink" / "Our clients" over "Weboldalak, amiket mi készítettünk." / "Websites we built." Each card:
the figure (or, without one, the name), "name · kind", what we did; the wording is `CLIENTS` in `site/pages.mjs`.
Names as the founder confirmed them; a figure only where the founder or the PDF gives it plainly.

- Webshops: Hoofbútor · Bútor webshop (one word, as in the PDF), 28× ROAS over the years in total, with Péter's review
  beside it (its ad account carries another name, never printed); Karaja Makeup Hungary · Kozmetikai webshop, 15× ROAS
  on Google on average (the PDF's "15x ROAS kozmetikai webshopnál", which the founder says is Karaja) and 200+ sales from
  our Facebook ads at about 2500 Ft each (the PDF's ad sets: 1968 and 2680 Ft a purchase); a webshop the founder could
  not name, 9× cheaper per click (€0.18 before, €0.02 ours, €0.03 a landing page view); Realbeauty.hu · Kozmetikai
  webshop, 2×: their best month's revenue doubled in the first month (from July 2023); ZsM Sportruházat · Webshop, 800 Ft
  (€2.19) per smartwatch sale in their first Christmas campaign.
- B2B: Tony Web Studio · Webstúdió, 200+ leads over several months; a luxury real estate company · "Olivér, Meta
  Marketing Pro-ként": +130% leads from not a forint more (the whole account: October 2022, 84 leads from 2 623 941 Ft;
  29 January to 27 February 2023, 193 from 2 622 409 Ft; 31 237 Ft then 13 588 Ft a lead; October's dearest campaign
  181 627 Ft for one lead). It was the property client, advised by the founder as a Meta Marketing Pro, not an agency
  client: unnamed until they agree (the advice to the founder). "A bit more dramatic" was asked for and given with these
  true numbers; "181 627 Ft to 12 028 Ft" is not a headline (the worst campaign set against the best).
- Webinars and events: Karaja Makeup Hungary · Workshopok (several hundred sign-ups from all over the country); Bridle
  Up Hope · Alapítvány (the marketing start in Hungary, no figure); Jézus Krisztus Utolsó Napi Szentjeinek Egyháza ·
  Húsvéti kampány, 30+ countries and languages (Instagram, Facebook, YouTube, a website, social media consulting).
- Local services: Rita’s Beauty Corner · Szépségszalon (website and all marketing, linked to ritasbeautycorner.hu);
  Lunelle Aesthetics · Esztétikai klinika, Budapest (the original website, linked to lunelleclinic.hu); Dorombolda
  Cicahotel · Macskahotel (first ads).
- Website service page: Lunelle Aesthetics and Rita’s Beauty Corner.
- The door webshop is named (live): onlineajtok.hu on its case page (title, crumb, eyebrow, lead, with the PDF's
  "folyamatosan 50-80x" as "50× és 80× közötti megtérülés"), on the result cards and in the running band of numbers.
  The domain no longer answers, so it is not linked. 23× ROAS stays the unnamed watch webshop's.

Waiting for the founder: Tony Web Studio's cost per lead ("2500-3000 forint környékén ... 2024-ben ... igen, 3500"), the
Church's name (the official Hungarian form is on the page; the founder wrote "Az Utolsó Napi Szentek Jézus Krisztus
Egyháza"), the property client's OK to be named, and which old websites to show as demos (with their files). Left out:
the ChatGPT notes' 300% more leads, −50% CPA and 20× average ROAS (no client or dates; some may be Meta work).

What each page shows:

- Interest media: the definition, the claim ("Miért interest media?" / "Why interest media?"), the six problems with
  their services, FlyX Tenerife's 69K and Prof Enzo's 9,8M+ (views on Facebook), the four results, four questions.
- Kikkel dolgozunk / Who we work with: the home page's "who" heading and lead, then under "Területek" / "Fields"
  (since v24; it repeated the page's name before) "Válaszd ki a területed." / "Pick your field." with six cards: the home page's four, plus two new lines: "Videók és oldalak az egészségről:
  Prof Enzo oldala organikusan 9,8M+ megtekintést ért el a Facebookon." / "Videos and pages about health: Prof Enzo's
  page reached 9.8M+ organic views on Facebook." and "Reelek, oldalak, hirdetések és foglalási rendszer egy tenerifei
  élményközpontnak." / "Reels, pages, ads and a booking system for an experience centre on Tenerife."
  Since v23 it also shows all six cases and the twelve clients, each client once (one section since v24, above).
- Each field: three problems (each to its service), "Akikkel dolgoztunk." / "Who we have worked with." (its cases,
  then its clients; "Valódi esetek, valódi számok." until v24), the reviews, a row of clips, "Amivel elérjük." / "What it takes." over the services, three questions.
  Webshops: the door and watch cases, the watch webshop's review. B2B: the hall builder and his review. Webinars and
  events: the healthcare webinar and its review, Up To Youth's clips with their note. Local services: FlyX Tenerife,
  Rita's and János's reviews. Health and wellness: Prof Enzo and the healthcare webinar, three reviews (the webinar's,
  Rita's, János's), Prof Enzo's clips. Tourism: FlyX Tenerife and its clips.
- The footer gains a third group, "Kikkel dolgozunk" / "Who we work with", and "Mi az interest media?" in the
  SocialStream group.
- The menu (since v23): "Kikkel dolgozunk" / "Who we work with" joins it (six links), and its "Eredmények" /
  "Results" goes to the case studies page (it was the home page's #eredmenyek). The home page's service, result and
  field cards link to their pages ("Részletek" / "Details", "Az eset" / "The case"), with "Minden esettanulmány" /
  "All case studies" under the results and "Mind a hat terület és az ügyfeleink" / "All six fields and our clients"
  under the fields.

Still open (the pages went live with these as they are):

- Two pairs overlap: webinars and health both show the healthcare webinar; local services and tourism both lead with
  FlyX Tenerife. Keep both of each pair, or merge one away.
- "Tenerife" is on the first screen of the local services and tourism pages (FlyX Tenerife's name, as on its case
  page), never in a "where we work" sense.
- Rita's and János's reviews sit on both the local services and the health pages.
- The explainer's first question repeats the definition its first screen shows.

## NEW, to confirm: a business problem for each service

Each concept has a block before the services that names the problems businesses run into. Every problem
links to the service card that answers it. Each problem is the reverse of that service's own line, or one
of the three questions the old problem section asked. Those three questions are no longer on the pages.

Around the block:

- Eyebrow: Ismerős? / Sound familiar?
- Heading (Daylight's): Posztolsz. Hirdetsz. Mégsem jönnek a vevők? / You post. You advertise. And still no buyers?
- Text (Daylight's): A legtöbb vállalkozás ugyanabba a falba ütközik… / Most businesses hit the same wall…
- Label on each link: Ebben segítünk / How we help
- Closing line, in Pulse, Premiere and Studio (Daylight's): Nem a platformmal van a baj, hanem azzal, hogy *senki nem látja egyben*.

The six problems:

1. **Videó tartalomgyártás / Video production**
   - HU: A videóid mellett mindenki továbbgörget.
   - EN: People scroll straight past your videos.
2. **Social média jelenlét / Social media presence**
   - HU: Posztolsz, amikor jut rá idő, de alig reagál valaki.
   - EN: You post when you find the time, and hardly anyone reacts.
3. **Fizetett hirdetés / Paid advertising**
   - HU: A hirdetés hónapról hónapra drágul, és nem tudod, mit hoz vissza.
   - EN: Ads cost more every month, and you can’t tell what they bring back.
4. **Weboldal és landing / Website and landing pages**
   - HU: Kattintanak, aztán vásárlás nélkül eltűnnek az oldaladról.
   - EN: People click, then leave your site without buying.
5. **Automatizáció és e-mail / Automation and email**
   - HU: Az érdeklődők kihűlnek, mert senki nem keresi őket időben.
   - EN: Leads go cold because nobody gets back to them in time.
6. **Növekedési stratégia / Growth strategy**
   - HU: Nem tudod, melyik videó hozta a vásárlást, és hogy merre tovább.
   - EN: You can’t tell which video brought the sale, or what to do next.

## NEW arrangement, to confirm: elsewhere and with us

The problem's own sentences, set side by side. Pulse has it after the results, Aurora after the services, and
Aurora Mix after the results, as two cards laid over each other.

Heading: Máshol és *nálunk*. / Elsewhere and *with us*.

| Máshol / Elsewhere | A SocialStreamnél / At SocialStream |
|---|---|
| A videót egy ember készíti. / One person makes the video. | Mi gyártjuk a videót. / We make the video. |
| A hirdetést egy másik futtatja. / Another runs the ads. | Mi futtatjuk a hirdetést. / We run the ads. |
| Az oldalt egy harmadik rakta össze. / A third built the website. | Mi építjük az oldalt, ami befejezi, amit a videó elkezdett. / We build the page that finishes what the video started. |
| Senki nem felel azért, hogy legyen vásárlás. / Nobody answers for whether anything sells. | És mi mérjük, mit hozott. / And we measure what it brought in. |

## NEW, to confirm: labels on Aurora Mix only

- On the film's card, as a story's caption: Márkafilm / Brand film
- The two arrows beside the reviews (read out by screen readers, not shown): Előző vélemény / Previous review,
  Következő vélemény / Next review

## NEW, live, for the founder to read: the Spanish pages (2026-11-18)

On "Yes, build Spanish", every page also exists in Spanish under `/es/`. The Spanish is in `site/es-words.mjs`, one
[English, Spanish] pair per text (389 of them), written for Spain: "tú" to the reader, Canarian "ustedes" (since v17) in the questions a
reader asks the team, euros the Spanish way (216K €, 0,29 €, 1.650 €), the same numbers and nothing new. The claim:
"Las ~~redes sociales~~ han muerto. El *interés* ha ocupado su lugar." Words kept as they are: interest media,
landing page(s), leads, copywriting, Reels, Stories, Feed, ROAS, B2B and every name. Hooks are "ganchos", the funnel
"embudo", a partner a "cliente" ("dos nuevos clientes al mes"). The buttons the scripts write are in ss.js, kit.js
and site.js ("Activar sonido" / "Silenciar", "Reproducir" / "Pausa", the form's topics and messages). Since v18 the
film plays in Spanish on the Spanish pages (its lines below). Change a line in `site/es-words.mjs` and rebuild.

Since 2026-11-26 (the founder: "Spanish site on .es") the Spanish pages live at the root of socialstream.es instead
of under socialstream.hu's `/es/`, with the same words. New with the move, the 404 page of each domain
(`tools/site.mjs`):
- socialstream.es, in Spanish: "Esta página no existe." / "Puede que haya un error en la dirección o que esta página
  ya no exista." / "Volver a la página de inicio", then a Hungarian line ("Ez az oldal nem létezik. Ugrás a magyar
  főoldalra.") and the English one ("This page doesn't exist. Go to the home page.") linking socialstream.hu.
- socialstream.hu keeps its Hungarian page; its Spanish line ("Esta página no existe. Ir a la página de inicio.")
  now links socialstream.es.

## Approved: the brand film in Spanish (2026-11-18)

The founder approved these lines before the first render ("Yes, render them"). They are the Spanish site's own
words for the English cut's lines, so the film and the pages say the same thing; the money is the English cut's
euros written the Spanish way. FlyX's three comments stay in English, as in both cuts. In the film's order (they live
in `video/sizzle/build.py`, `TEXT["es"]`):

- Publicas. / Pagas anuncios. / ¿Y aun así nadie compra?
- Las ~~redes sociales~~ han muerto. / El *interés* ha ocupado su lugar.
- FlyX Tenerife · Centro de experiencias · 69K visualizaciones en un reel · Comentario
- Prof Enzo · Facebook · 9,8M+ visualizaciones · 33K seguidores
- Fragmentos de nuestros vídeos · Rodaje · Edición · Subtítulos · Reels · Podcast y entrevista
- Hacemos el *vídeo*, gestionamos los *anuncios* y medimos lo que *generan*. (chips: 81× · 216K € · 23× · 0,29 €)
- Constructora de naves industriales · B2B · Meta · 216K € · facturación en una semana · Lun Mar Mié Jue Vie Sáb Dom
- Tienda online de puertas · Google Performance Max · 81× ROAS · 1 € → 81 €
- Tienda online de relojes · Navidad · 23× ROAS · más de 21K € de facturación
- Webinar sanitario · ≈5.700 · registros con 1.650 € · 0,29 € por registro
- Desde 2022 · 820K+ € · presupuesto gestionado
- No te fíes de nuestra palabra. *Fíate de la suya.*
- Péter · Hoof Bútor: “Hubo compras desde el día del lanzamiento…” · Cliente constructor de naves · B2B: “…tantas
  solicitudes de presupuesto como antes en medio año.” · Tienda online de relojes: “…la temporada navideña jugó a
  nuestro favor y no en contra.” · Empresa sanitaria: “…el contador se paró en casi 5.700, apenas podíamos creer…” ·
  Rita · Rita’s Beauty Corner: “Los resultados llegaron rápido…” · János · EJ Massage Therapies: “Solo puedo
  recomendarlos.”
- Vídeos que se ven *hasta el final.* / Anuncios que *salen rentables.* / Agencia de interest media

## NEW, to confirm: the site's pages (2026-11-16)

socialstream.hu grows from one page into 24: the home page and eleven more, each in Hungarian and in English
(`site/pages.mjs` holds every new word; the plan is the Claude Docs doc "SocialStream SEO, AEO and subpage plan").
The new sentences only restate what the site already says: the same six services, the four results, the steps, the
team, the reviews (word for word), "2022 óta", "Tenerife és Budapest", "havonta legfeljebb két új partner". English
pages show the English page's euros (content.mjs), never a new conversion.

Every page has its own title and description, a heading (what the page is, then a line), a two-sentence answer, and
ends with the audit form. Titles and descriptions:

| Page | Title (HU / EN) |
|---|---|
| Home | unchanged: SocialStream · Interest media ügynökség / SocialStream · Interest media agency |
| Szolgáltatások / Services | Szolgáltatások: videó, social media és hirdetés / Services: video, social media and ads |
| Videó / Video | Hirdetési videó és reels készítés / Video production for ads and reels |
| Social | Social media kezelés és tartalomgyártás / Social media management and content |
| Hirdetés / Ads | Facebook, TikTok és Google hirdetéskezelés / Meta, TikTok and Google ads management |
| Weboldal / Web | Landing oldal és weboldal készítés / Landing pages and websites that convert |
| Automatizáció / Automation | E-mail marketing és automatizáció / Email marketing and automation |
| Stratégia / Strategy | Marketing stratégia és funnel audit / Marketing strategy and funnel audit |
| Rólunk / About us | Rólunk: interest media ügynökség 2022 óta / About us: an interest media agency since 2022 |
| Ingyenes audit / Free audit | Ingyenes 30 perces marketing audit / Free 30-minute marketing audit |
| GYIK / FAQ | Gyakori kérdések / Frequently asked questions |
| Kapcsolat / Contact | Kapcsolat / Contact |

Each ends in " · SocialStream". The descriptions are in `site/pages.mjs`.

New on every page:

- Menu (header): Szolgáltatások, Eredmények, Rólunk, Kérdések, Kapcsolat / Services, Results, About us, Questions,
  Contact. On tablets and phones a "Menü" / "Menu" button opens them. The HU / EN switch is a link to the other
  language's page.
- Footer: two columns of links (Szolgáltatások: Minden szolgáltatás and the six; SocialStream: Rólunk, Ingyenes
  audit, Gyakori kérdések, Kapcsolat), and the line "Interest media ügynökség · 2022 óta · Tenerife és Budapest"
  (before: without "2022 óta").
- Breadcrumb (subpages): Főoldal / Szolgáltatások / … (read out as "Morzsamenü" / "Breadcrumb").

New sentences worth a look (all in `site/pages.mjs`):

- The services page: "Hat szolgáltatás, *egy csapattól*." / "Six services, *one team*."
- Each service page's heading line is the service's own line (content.mjs); above it, the search words: "Hirdetési
  videó és reels készítés", "Social media kezelés", "Facebook, TikTok és Google hirdetéskezelés", "Landing oldal és
  weboldal készítés", "E-mail marketing és automatizáció", "Marketing stratégia és funnel audit".
- "Mit kapsz?" / "What you get": a list per service, from the service's own words, the steps' chips and the tags.
- The video page: "Akik csinálják: David (hookok, forgatás, kreatív irány) és Bálint (forgatás, vágás, hang és fotó)."
  and under its reels "Az Up To Youth az alapítónk saját szervezete." / "Up To Youth is our founder's own organisation."
- About us: "Interest media ügynökség, *2022 óta*.", the facts as cards (2022 óta dolgozunk · 300M+ Ft kezelt
  hirdetési büdzsé · 4 ember a csapatban · 2 új partner havonta, legfeljebb), "A nevünk" over the claim and the
  name's line (content.mjs). The first paragraph ends "ma négyen vagyunk, és havonta legfeljebb két új partnert
  vállalunk." / "today there are four of us, and we take on at most two new partners a month."; the places sit under
  the team's heading: "Tenerifén és Budapesten dolgozunk." / "We work from Tenerife and Budapest." (the founder,
  2026-11-16: off the first screen, as on the home page).
- Contact: "Írj nekünk, *válaszolunk*." / "Write to us. *We'll reply.*"
- Questions: the home page's eight (two reworded to stand alone: "Mennyi ideig tart az audit?", "Mi történik, miután
  elküldöm a jelentkezést?", "Mit kapok az audit végén?") and eleven new ones answered from the site's facts (the six
  services, B2B on Facebook, the results, the budget managed, landing page or website, what we automate, what comes
  after the audit, who it is not for, how many new partners, who works on an account, since when). A few of them
  also sit on the service pages.

Case studies (2026-11-16, the founder: "Case studies first"; new copy, waits for the founder's yes). Each says only
what the site already says about its result (content.mjs: results, voices, who) and leaves out what is not there yet:
the period, the budget, what was made and changed.

| Page | Address (HU · EN) | Title (HU / EN) |
|---|---|---|
| Esettanulmányok / Case studies | /esettanulmanyok/ · /en/case-studies/ | Esettanulmányok: valódi ügyfelek, valódi számok / Case studies: real clients, real numbers |
| Ajtó webshop / Door webshop | …/ajto-webshop/ · …/door-webshop/ | Ajtó webshop: 81× ROAS Google Performance Maxszel / Door webshop: 81× ROAS with Google Performance Max |
| Csarnoképítő / Hall builder | …/b2b-csarnokepito/ · …/industrial-hall-builder/ | B2B Facebook-hirdetés: 79M Ft egy hét alatt / B2B Facebook ads: €216K in one week |
| Karóra webshop / Watch webshop | …/karora-webshop/ · …/watch-webshop/ | Karóra webshop: 23× ROAS a karácsonyi szezonban / Watch webshop: 23× ROAS over Christmas |
| Egészségügyi webinár / Healthcare webinar | …/egeszsegugyi-webinar/ · …/healthcare-webinar/ | Webinár-jelentkezők 105 Ft-ért: egészségügyi eset / Webinar registrants at €0.29 each: a healthcare case |

- The hub: "Esettanulmányok: Számok, amiket az ügyfeleinknek hoztunk." (the home page's heading), "Valódi ügyfelek,
  valódi számok: minden esetnél ott a platform, és ahol van, az ügyfél saját szava.", "Válassz egy esetet." / "Pick a
  case.", then the three clients' words from the home page.
- A case: its result as the heading (e.g. "*79M Ft* bevétel egy hét alatt."), a sentence from the site's own words
  (the B2B card, the FAQ's "Ezt egy ajtó webshop Google Performance Max kampányában értük el", the watch webshop's
  and the webinar's quotes retold), the stat card, the client's words where the site has them (none for the door
  webshop: Péter's Hoof Bútor quote is not tied to it), "Amivel elértük." / "What it took." (Fizetett hirdetés), and
  "További esetek." / "More cases.".
- Every footer adds "Esettanulmányok" / "Case studies" to the SocialStream column. The header's "Eredmények" still
  goes to the home page's results (the founder's call).
- Drafts, built only with SS_DRAFTS=1 (dist/site-drafts), never uploaded: FlyX Tenerife ("*69K* megtekintés egy
  reelen.", its most-played Facebook reel) and Prof Enzo ("*9,8M+* megtekintés.", every view of the Facebook page
  since it began, with 33K followers), and the social media page's "Ügyfeleink fiókjai, számokban." with both. The
  clients agreed to be named; what SocialStream did for each, and since when, waits for the founder.

Left out until the founder sends them: pricing, the legal notice and privacy policy, a phone number or address,
profile links, proof for automation, the named clients' numbers outside the drafts (Prof Enzo's 9.8M+ views, FlyX's
69K on one reel: the film shows them; the clients agreed, but our part in them is not on the site yet), "Ezt az oldalt is mi
építettük." on the web page (the doc suggests it, the site does not say it), and the doc's title, meta and H1-line
drafts for the home page. Also asked: the home page's reels show Up To Youth's clips without saying it is the
founder's own organisation (the video page says so); the home page stays as it is until the founder decides.
