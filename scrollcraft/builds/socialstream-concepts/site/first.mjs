// The first steps on socialstream.hu's Hungarian pages (since 2026-12-10, the owner's direction of 2026-12-09): the
// 30-minute audit is gone from them, and in its place half the visitors get the 5-minute video audit (a link and an
// email; we send back a short screen recording, no call) and half the quiz with an instant score (7 questions, 0 to 21
// points, three bands, the three things to fix first, the result unlocked with an email, an offer per band: the free
// guide, the video audit or a booking). A pop-up offers the free guide "Az első másodperc" to any email address, with
// the newsletter as a separate, unticked box. Every form goes to Pulse (first.js), which saves the contact and sends the
// reply. The words are the marketing session's assets (COPY.md lists them and the few changes). Since the same day the
// English pages and socialstream.es have the same two halves in their own words (the assets' English and Spanish:
// VIDEOS, site/quiz-en.mjs, site/quiz-es.mjs), without the pop-up and the guide (there is no English or Spanish download),
// and their own Pulse forms (tools/pulse-setup.mjs) with the same fields and the Hungarian source values.
//
// Which half a visitor is in: the line of script in the head (STEP_SCRIPT) sets <html data-step="video|quiz"> before
// the first paint, and first.css shows the matching blocks (.ss-only-video, .ss-only-quiz; video when there is no
// script). It picks at random, and keeps the pick (the visitor's "arm" in the test) in the ss_step cookie only once the
// visitor allows statistics (first.js), as Pulse's own split tests do. ?lepes=video or ?lepes=kviz in the address shows
// one half without changing the arm.
//
// The tracking (every page of socialstream.hu, Hungarian and English): consent.js, Pulse's own cookie banner, runs
// first; the Google tag waits for "statistics" and the Meta pixel for "marketing", each in a <template> it releases.
import { esc, ARROW } from '../parts.mjs';
import { CONFIG } from './first-config.mjs';
import { QUIZ, QUIZZES, NEWS_CONSENT } from './quiz.mjs';

// ---------- the 30-minute audit's words, changed for the first steps ----------
// site/pages.mjs calls this once, before it builds the pages, so every page and its structured data say the same thing:
// the Hungarian since 2026-12-10, the English (and so the Spanish, looked up from it in es-words.mjs) since the English
// and Spanish first steps of the same day. New English and Spanish words, for the native reviewer (COPY.md). The concept
// pages (build.mjs) never load this.
export function patchFirst(C) {
  C.ticks[1].hu = 'Hívás nélkül';
  C.ticks[1].en = 'No call';
  C.steps.items[0].hu = ['Audit', 'Ingyenes, hívás nélkül. Megnézzük a hirdetésedet, a tartalmadat vagy a landing oldaladat, és megmutatjuk, hol folyik el a pénz.'];
  C.steps.items[0].en = ['Audit', 'Free, no call. We look at your ad, your content or your landing page and show you where the money leaks.'];
  C.offer.h2.hu = 'Pár perc, ami megmutatja, <em>hol hagysz pénzt az asztalon</em>.';
  C.offer.h2.en = 'A few minutes that show <em>where you\'re leaving money on the table</em>.';
  C.offer.specs[0][1] = ['Pár perc', 'A few minutes'];
  C.faq.items[1][1] = ['Neked pár perc. Nincs hívás, és nem kell időpontot egyeztetni.', 'A few minutes of your time. No call, and no appointment to arrange.'];
  C.faq.items[2][1] = ['E-mailben kapod meg az eredményt. Ha utána beszélni szeretnél, az már a te döntésed.', 'You get the result by email. If you want to talk after that, that is your call.'];
  C.faq.items[3][1] = ['Őszinte választ arra, hol folyik el a pénz a hirdetéseidben, a tartalmadban vagy a funneledben, és mit javítanánk elsőként. Még mielőtt bármit fizetnél.',
    'An honest answer on where the money leaks in your ads, your content or your funnel, and what we would fix first. Before you pay anything.'];
}
export const patchHu = patchFirst;

// ---------- the two first steps, in each language ----------
// The words are the marketing session's assets (SocialStream Content/brain/marketing/assets/: video-audit.md, quiz.md,
// and since 2026-12-10 their English and Spanish, video-audit-en.md, -es.md, quiz-en.md, -es.md), with the few
// changes COPY.md lists and why. The small words around them (L3) are new.
const L3 = {
  hu: { sending: 'Küldjük…', hp: 'Ezt hagyd üresen', jsVideo: 'A küldéshez JavaScript kell. Írj nekünk:', jsQuiz: 'A kvízhez JavaScript kell. Írj nekünk:',
    privacy: CONFIG.privacy, audit: '/ingyenes-audit/', howK: 'Hogyan működik', howH: 'Három lépés, <em>hívás nélkül</em>.',
    fail429: 'Túl sok próbálkozás egyszerre. Várj egy percet, és próbáld újra.', fail: 'Most nem sikerült elküldeni. Próbáld újra, vagy írj nekünk: hello@socialstream.hu.' },
  en: { sending: 'Sending…', hp: 'Leave this empty', jsVideo: 'Sending needs JavaScript. Write to us:', jsQuiz: 'The quiz needs JavaScript. Write to us:',
    privacy: '/en/privacy/', audit: '/en/free-audit/', howK: 'How it works', howH: 'Three steps, <em>no call</em>.',
    fail429: 'Too many tries at once. Wait a minute and try again.', fail: 'It could not be sent just now. Try again, or write to us: hello@socialstream.hu.' },
  es: { sending: 'Enviando…', hp: 'Deja esto vacío', jsVideo: 'Para enviar hace falta JavaScript. Escríbenos:', jsQuiz: 'El quiz necesita JavaScript. Escríbenos:',
    privacy: '/privacidad/', audit: '/auditoria-gratuita/', howK: 'Cómo funciona', howH: 'Tres pasos, <em>sin llamada</em>.',
    fail429: 'Demasiados intentos a la vez. Espera un minuto y vuelve a intentarlo.', fail: 'No se ha podido enviar ahora. Inténtalo de nuevo o escríbenos: hello@socialstream.hu.' },
};
const lang = l => (L3[l] ? l : 'hu');
const privacyLink = (label, l = 'hu') => `<a href="${esc(L3[lang(l)].privacy)}">${label}</a>`;
// the days the video takes: the owner's number (CONFIG.videoDays), a visible placeholder until then (it stops a live build)
export const days = (l = 'hu') => { const n = CONFIG.videoDays || '[X]'; return ({ hu: `${n} munkanapon`, en: `within ${n} working days`, es: `en ${n} días laborables` })[lang(l)]; };

// "Honnan hallottál rólunk?": the owner's decision of 2026-12-10 (business.md: every lead form passes its source to
// Pulse) and the audit's list of answers (brain/audit-2026-12/report/09, H4), required on the video audit and the quiz.
// The English and Spanish show the same answers translated, but send the Hungarian value, so Pulse keeps one set of
// sources (the marketing session, 2026-12-10); Pulse takes these values and no other (tools/pulse-setup.mjs). The error
// lines: the Hungarian is new, the English and Spanish are the assets'.
export const HEARD = {
  options: ['Instagram', 'TikTok', 'Facebook', 'Facebook-csoport', 'LinkedIn', 'YouTube', 'Google', 'ChatGPT vagy más AI', 'Ajánlás', 'Egyéb'],
  hu: { label: 'Honnan hallottál rólunk?', pick: 'Válassz…', err: 'Válaszd ki, honnan hallottál rólunk.' },
  en: { label: 'Where did you hear about us?', pick: 'Choose…', err: 'Please tell us where you heard about us.',
    labels: ['Instagram', 'TikTok', 'Facebook', 'Facebook group', 'LinkedIn', 'YouTube', 'Google', 'ChatGPT or another AI', 'A recommendation', 'Other'] },
  es: { label: '¿Cómo nos conociste?', pick: 'Elige una opción', err: 'Elige una opción para continuar.',
    labels: ['Instagram', 'TikTok', 'Facebook', 'Grupo de Facebook', 'LinkedIn', 'YouTube', 'Google', 'ChatGPT u otra IA', 'Me lo recomendó alguien', 'Otro'] },
};
HEARD.label = HEARD.hu.label; HEARD.pick = HEARD.hu.pick; HEARD.err = HEARD.hu.err;
export const heardFor = (l = 'hu') => { const H = HEARD[lang(l)]; return { label: H.label, pick: H.pick, err: H.err, options: HEARD.options, labels: H.labels || HEARD.options }; };
const heardSelect = (id, l) => { const H = heardFor(l); return `<div class="field full"><label for="${id}">${H.label}</label><select id="${id}" name="heard" required data-err="${esc(H.err)}" aria-describedby="${id}-e"><option value="">${H.pick}</option>${H.options.map((o, i) => `<option value="${esc(o)}">${H.labels[i]}</option>`).join('')}</select><span class="err" id="${id}-e"></span></div>`; };

// The video audit (video-audit.md and its English and Spanish): the consent sentence is also what Pulse records as
// agreed to; d is the days phrase (days()).
export const VIDEOS = {
  hu: {
    eyebrow: 'Ingyenes videós audit',
    h2: 'Küldj egy linket. <em>Kapsz egy videót</em>, hogy mit javíts.',
    sub: 'Az oldaladat, a hirdetésedet vagy a profilodat végignézzük, és egy rövid képernyőfelvételen megmutatjuk, mi tartja vissza a vásárlót. Nincs hívás, nincs hosszú űrlap.',
    gets: [['Egy rövid képernyőfelvételt.', 'Kb. 5 percben végigmegyünk azon, amit küldtél, és hangosan mondjuk, mit látunk.'],
      ['Konkrét javítandókat.', 'Nem általános tanácsot: megmutatjuk, hol akad el a néző, a kattintó vagy a vásárló.'],
      ['Egy következő lépést.', 'A videó végén megmondjuk, mivel kezdenéd el, még mielőtt bármit fizetnél.']],
    specs: [['Hossz', 'Kb. 5 perc'], ['Ár', 'Ingyenes'], ['Hívás', 'Nincs']],
    scarce: 'A videó nem kötelez semmire. Ha utána együtt dolgoznánk, tudd: havonta legfeljebb két új partnert vállalunk.',
    trust: '300M+ Ft kezelt büdzsé 2022 óta. Mi gyártjuk a videót, mi futtatjuk a hirdetést, és mi mérjük, mit hozott.',
    how: d => [['Beküldöd.', 'Egy link és egy e-mail cím. Ennyi.'], ['Megnézzük.', 'Egy emberünk végignézi, és felveszi a képernyőt. Nem automata, nem sablon.'],
      ['Megkapod.', `A videó linkjét e-mailben küldjük, ${d} belül. Válaszolhatsz rá, ha kérdésed van.`]],
    faq: d => [['Mennyibe kerül?', 'Semmibe. Ingyenes, és nem jár kötelezettséggel.'],
      ['Mit nézzetek meg?', 'Egyet a háromból: egy oldalt (például egy landing vagy egy termékoldal), egy hirdetést vagy egy profilt. Olyan linket küldj, amit be nem jelentkezve is meg lehet nyitni.'],
      ['Mikor kapom meg?', `${d} belül küldjük az e-mailedre. Ha valamiért nem tudjuk megnyitni a linket, írunk, és kérünk egy másikat.`],
      ['Mi történik utána?', 'Semmi nyomás. Megnézed a videót, kipróbálod, amit javasoltunk. Ha kérdésed van, válaszolj az e-mailre. Ha úgy érzed, jó lenne együtt dolgozni, azt is megbeszéljük.']],
    form: { h: 'Kérem a videós auditot', link: 'Link, amit megnézzünk', linkHint: 'Oldal, hirdetés vagy profil linkje. Olyat írj be, ami be nem jelentkezve is megnyílik.',
      email: 'E-mail cím, ahová küldjük', emailHint: 'Ide küldjük a videó linkjét.', btn: 'Kérem a videót', under: 'Nem küldünk reklámlevelet ebből a kérésből. Csak a videót és egy esetleges kérdést.' },
    err: { link: 'Írj be egy teljes linket, például https://...', email: 'Ellenőrizd az e-mail címet.', consent: 'A küldéshez jelöld be a hozzájárulást.' },
    thanks: d => ({ h: 'Megvan. Dolgozunk rajta.', p: [`Megkaptuk a linkedet. Egy emberünk megnézi, és felveszi a videót. ${d} belül küldjük az e-mail címedre.`, 'Most küldtünk egy visszaigazolást. Ha pár percen belül nem látod, nézd meg a spam mappát is.'],
      meanwhile: 'Mit tehetsz addig:', todo: ['Ha van valami, amire külön figyeljünk, válaszolj a visszaigazoló e-mailre egy mondatban.'], cases: ['Nézd meg, mivel dolgoztunk eddig:', 'Esettanulmányok', '/esettanulmanyok/'] }),
    consent: 'Hozzájárulok, hogy a SocialStream a megadott e-mail címemet és linkemet arra használja, hogy elkészítse és elküldje nekem a videós auditot, és erről e-mailben kapcsolatba lépjen velem. Bármikor leiratkozhatok, vagy kérhetem az adataim törlését a hello@socialstream.hu címen.',
    details: 'Részletek:', privacy: 'Adatkezelési tájékoztató',
  },
  en: {
    eyebrow: 'Free video audit',
    h2: 'Send us a link. <em>Get a video</em> on what to fix.',
    sub: 'We go through your website, your ad or your profile and show you on a short screen recording what is holding customers back. No call, no long form.',
    gets: [['A short screen recording.', 'About 5 minutes. We go through what you sent and say out loud what we see.'],
      ['Specific things to fix.', 'Not general advice. We show you where a viewer, a clicker or a buyer gets stuck.'],
      ['A next step.', 'At the end we tell you what we would start with, before you pay anything.']],
    specs: [['Length', 'About 5 minutes'], ['Price', 'Free'], ['Call', 'None']],
    scarce: 'The video does not commit you to anything. If we end up working together, know that we take on at most two new partners a month.',
    trust: '€820K+ in ad budget managed since 2022 (mostly in Hungary). We make the video, we run the ads, and we measure what they brought.',
    how: d => [['You send it.', 'One link and one email address. That is all.'], ['We look.', 'A person on our team goes through it and records the screen. Not automated, not a template.'],
      ['You get it.', `We email you the link to the video ${d}. Reply to the email if you have questions.`]],
    faq: d => [['What does it cost?', 'Nothing. It is free and comes with no obligation.'],
      ['What should I send?', 'One of three things: a page (for example a landing page or a product page), an ad, or a profile. Please send a link that opens without logging in.'],
      ['When do I get it?', `We email it to you ${d}. If we cannot open your link for some reason, we write to you and ask for another one.`],
      ['What happens after?', 'No pressure. You watch the video and try what we suggested. If you have a question, reply to the email. If you feel it would be good to work together, we talk about that too.']],
    form: { h: 'Get my video audit', link: 'Link for us to look at', linkHint: 'The link to a page, an ad or a profile. Please use one that opens without logging in.',
      email: 'Email address to send it to', emailHint: 'This is where we send the link to your video.', btn: 'Get my video', under: 'We do not send marketing emails from this request. Only your video, and a question if we have one.' },
    err: { link: 'Enter a full link, for example https://...', email: 'Please check your email address.', consent: 'Please tick the consent box to send your request.' },
    thanks: d => ({ h: 'Got it. We are on it.', p: [`We have your link. A person on our team will look at it and record your video. We will email it to you ${d}.`, 'We have just sent you a confirmation. If you do not see it in a few minutes, check your spam folder too.'],
      meanwhile: 'What you can do meanwhile:', todo: ['If there is something you want us to pay special attention to, reply to the confirmation email in one sentence.'], cases: ['See what we have worked on so far:', 'Case studies', '/en/case-studies/'] }),
    consent: 'I agree that SocialStream may use my email address and the link I provided to prepare and send me the video audit, and to contact me about it by email. I can unsubscribe at any time, or ask for my data to be deleted, at hello@socialstream.hu.',
    details: 'Details:', privacy: 'Privacy notice',
  },
  es: {
    eyebrow: 'Auditoría gratuita en vídeo',
    h2: 'Mándanos un enlace. <em>Recibes un vídeo</em> con lo que mejorar.',
    sub: 'Revisamos tu web, tu anuncio o tu perfil y te mostramos en una grabación de pantalla corta qué frena a tu cliente. Sin llamada, sin formulario largo.',
    gets: [['Una grabación de pantalla corta.', 'En unos 5 minutos repasamos lo que nos has enviado y te contamos en voz alta lo que vemos.'],
      ['Mejoras concretas.', 'Nada de consejos genéricos: te enseñamos dónde se queda parado el que mira, el que hace clic o el que compra.'],
      ['Un siguiente paso.', 'Al final del vídeo te decimos por dónde empezarías, antes de que pagues nada.']],
    specs: [['Duración', 'Unos 5 minutos'], ['Precio', 'Gratis'], ['Llamada', 'Ninguna']],
    scarce: 'El vídeo no te compromete a nada. Si después quisieras trabajar con nosotros, te adelantamos que aceptamos como máximo dos clientes nuevos al mes.',
    trust: '820K+ € de presupuesto gestionado desde 2022. Hacemos el vídeo, lanzamos el anuncio y medimos qué ha traído.',
    how: d => [['Lo envías.', 'Un enlace y un email. Nada más.'], ['Lo revisamos.', 'Una persona de nuestro equipo lo mira y graba la pantalla. No es un robot ni una plantilla.'],
      ['Lo recibes.', `Te mandamos el enlace del vídeo por email ${d}. Si tienes dudas, puedes responder a ese email.`]],
    faq: d => [['¿Cuánto cuesta?', 'Nada. Es gratis y sin compromiso.'],
      ['¿Qué miráis?', 'Una cosa de las tres: una web (por ejemplo, una landing o la página de un producto), un anuncio o un perfil. Envíanos un enlace que se pueda abrir sin iniciar sesión.'],
      ['¿Cuándo lo recibo?', `Te lo enviamos por email ${d}. Si por algún motivo no podemos abrir el enlace, te escribimos y te pedimos otro.`],
      ['¿Qué pasa después?', 'Nada de presión. Ves el vídeo y pruebas lo que te proponemos. Si tienes preguntas, responde al email. Y si sientes que sería buena idea trabajar juntos, lo hablamos.']],
    form: { h: 'Quiero mi auditoría en vídeo', link: 'Enlace que debemos revisar', linkHint: 'Enlace de una web, anuncio o perfil. Mejor uno que se abra sin iniciar sesión.',
      email: 'Email al que te lo enviamos', emailHint: 'Aquí te enviamos el enlace del vídeo.', btn: 'Quiero el vídeo', under: 'No te enviamos publicidad por esta solicitud. Solo el vídeo y, si hace falta, alguna pregunta.' },
    err: { link: 'Escribe un enlace completo, por ejemplo https://...', email: 'Revisa la dirección de email.', consent: 'Para enviar la solicitud, marca la casilla de consentimiento.' },
    thanks: d => ({ h: 'Recibido. Nos ponemos con ello.', p: [`Hemos recibido tu enlace. Una persona de nuestro equipo lo revisa y graba el vídeo. Te lo enviamos a tu email ${d}.`, 'Acabamos de enviarte una confirmación. Si no la ves en unos minutos, mira también la carpeta de spam.'],
      meanwhile: 'Qué puedes hacer mientras tanto:', todo: ['Si hay algo en lo que quieras que nos fijemos, responde al email de confirmación con una frase.'], cases: ['Echa un vistazo a con quién hemos trabajado:', 'Casos de éxito', '/casos-de-exito/'] }),
    consent: 'Doy mi consentimiento para que SocialStream use mi email y mi enlace para preparar y enviarme la auditoría en vídeo, y para contactar conmigo por email sobre ella. Puedo darme de baja o pedir que se borren mis datos en cualquier momento escribiendo a hello@socialstream.hu.',
    details: 'Más información:', privacy: 'Política de privacidad',
  },
};
export const VIDEO = VIDEOS.hu;
export const VIDEO_CONSENT = VIDEOS.hu.consent;

// The quiz's half: the box's words are the quiz's own (site/quiz.mjs and its English and Spanish); the section around it
// asks the question of the asset's lead and lists the asset's one-page summary (the English and Spanish: new, the same
// way).
const QUIZ_SECS = {
  hu: { eyebrow: 'Ingyenes kvíz', h2: 'Posztolsz, hirdetsz, de <em>nem tudod, mi működik</em>?',
    checks: ['Válaszolj 7 rövid kérdésre.', 'Kapsz egy pontszámot 0 és 21 között, és a három dolgot, amit először javítanál.', QUIZZES.hu.self], specs: [['Kérdés', '7'], ['Pontszám', '0–21'], ['Ár', 'Ingyenes']] },
  en: { eyebrow: 'Free quiz', h2: 'You post, you run ads, but <em>you are not sure what is working</em>?',
    checks: ['Answer 7 short questions.', 'You get a score from 0 to 21, and the three things to fix first.', QUIZZES.en.self], specs: [['Questions', '7'], ['Score', '0–21'], ['Price', 'Free']] },
  es: { eyebrow: 'Quiz gratuito', h2: '¿Publicas, haces anuncios y <em>no sabes qué funciona</em>?',
    checks: ['Responde 7 preguntas cortas.', 'Recibes una puntuación de 0 a 21 y las tres cosas que arreglarías primero.', QUIZZES.es.self], specs: [['Preguntas', '7'], ['Puntuación', '0–21'], ['Precio', 'Gratis']] },
};

const checksOf = (k, l) => (k === 'video' ? VIDEOS[lang(l)].gets.map(([b, x]) => `<li><b>${b}</b> ${x}</li>`) : QUIZ_SECS[lang(l)].checks.map(c => `<li>${c}</li>`)).join('');
const specsOf = (k, l) => (k === 'video' ? VIDEOS[lang(l)].specs : QUIZ_SECS[lang(l)].specs).map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join('');

// the words beside a step's form at the end of a page: its eyebrow, heading, the three points, the three facts and,
// for the video, the asset's "no obligation" and trust lines
export function stepCopy(k, l = 'hu', { arrive = true } = {}) {
  const r = arrive ? ' data-r' : '', v = k === 'video', V = VIDEOS[lang(l)], S = QUIZ_SECS[lang(l)];
  return `<p class="eyebrow"${r}>${v ? V.eyebrow : S.eyebrow}</p>
      <h2 class="mx-h2" id="au-h-${k}"${r}>${v ? V.h2 : S.h2}</h2>${v ? `
      <p class="ss-sub"${r}>${V.sub}</p>` : ''}
      <ul class="checks"${r}>${checksOf(k, l)}</ul>
      <dl class="specs"${r}>${specsOf(k, l)}</dl>${v ? `
      <p class="scarce"${r}><i aria-hidden="true"></i><span>${V.scarce}</span></p>
      <p class="ss-trust"${r}>${V.trust}</p>` : ''}`;
}

// a step's points and its three facts alone (the free-audit page's first screen, under its own heading)
export const stepFacts = (k, l = 'hu') => `<ul class="checks">${checksOf(k, l)}</ul>
          <dl class="specs">${specsOf(k, l)}</dl>`;

// The video audit's form (video-audit.md, "Az űrlap"), its thank-you note drawn here and shown by first.js. method="post"
// so that a send before first.js runs never puts the email and the link in an address.
export const videoForm = (l = 'hu') => {
  const V = VIDEOS[lang(l)], f = V.form, t = V.thanks(days(l)), e = V.err, U = L3[lang(l)];
  return `<form class="app ss-form" data-ss-form="video" method="post" novalidate>
  <h3>${f.h}</h3>
  <div class="field full"><label for="v-link">${f.link}</label><input id="v-link" name="link" autocomplete="url" inputmode="url" placeholder="https://" required data-err="${esc(e.link)}" aria-describedby="v-link-h v-link-e"><span class="ss-note" id="v-link-h">${f.linkHint}</span><span class="err" id="v-link-e"></span></div>
  <div class="field full"><label for="v-email">${f.email}</label><input id="v-email" name="email" type="email" autocomplete="email" required data-err="${esc(e.email)}" aria-describedby="v-email-h v-email-e"><span class="ss-note" id="v-email-h">${f.emailHint}</span><span class="err" id="v-email-e"></span></div>
  ${heardSelect('v-heard', l)}
  <label class="ss-check"><input id="v-consent" type="checkbox" name="__consent" value="yes" required data-err="${esc(e.consent)}" aria-describedby="v-consent-e"><span>${V.consent} ${V.details} ${privacyLink(V.privacy, l)}.</span></label>
  <span class="err ss-check-err" id="v-consent-e"></span>
  <div class="ss-hp" aria-hidden="true"><label for="v-hp">${U.hp}</label><input id="v-hp" name="__hp" tabindex="-1" autocomplete="off"></div>
  <div class="actions">
    <button class="btn" type="submit"><span>${f.btn}</span>${ARROW}</button>
    <p class="hint">${f.under}</p>
  </div>
  <noscript><p class="hint">${U.jsVideo} <a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a></p></noscript>
  <div class="sending" hidden><i></i><span>${U.sending}</span></div>
  <div class="sent" hidden tabindex="-1"><b>${t.h}</b>${t.p.map(x => `<span>${x}</span>`).join('')}<span class="ss-sent-k">${t.meanwhile}</span><ul>${t.todo.map(x => `<li>${x}</li>`).join('')}<li>${t.cases[0]} <a href="${t.cases[2]}">${t.cases[1]}</a></li></ul></div>
  <p class="err ss-fail" role="alert" hidden></p>
</form>`;
};

// The quiz: its start here; the questions, the gate, the result and their words are drawn by first.js from the JSON in
// the box (the language's quiz, its newsletter sentence), so they never sit in the page's text for search engines.
export const quizBox = (l = 'hu') => {
  const Q = QUIZZES[lang(l)], U = L3[lang(l)];
  return `<div class="app ss-quiz" data-ss-quiz>
  <div class="ss-q-start">
    <h3>${Q.title}</h3>
    <p>${Q.intro}</p>
    <button class="btn" type="button" data-ss-start><span>${Q.start}</span>${ARROW}</button>
    <p class="hint">${Q.self}</p>
  </div>
  <script type="application/json" data-ss-quiz-data>${json({ ...Q, news: { ...Q.news, consent: Q.newsConsent } })}</script>
  <noscript><p class="hint">${U.jsQuiz} <a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a></p></noscript>
</div>`;
};

// the first step at the end of a page (in place of Mix's offer section): both halves, one shown
export const firstSec = (l = 'hu') => `  <!-- the first step: the 5-minute video audit or the quiz, half the visitors each (site/first.mjs) -->
  <div class="ss-first" id="audit">
  <section class="mx-offer ss-only-video" aria-labelledby="au-h-video">
    <div class="mx-sky low" aria-hidden="true"><i class="b1"></i><i class="b3"></i></div>
    <div class="wrap">
      <div class="mx-offer-copy">${stepCopy('video', l)}</div>
      <div class="mx-form" data-r style="--d:1">${videoForm(l)}</div>
    </div>
  </section>
  <section class="mx-offer ss-only-quiz" aria-labelledby="au-h-quiz">
    <div class="mx-sky low" aria-hidden="true"><i class="b1"></i><i class="b3"></i></div>
    <div class="wrap">
      <div class="mx-offer-copy">${stepCopy('quiz', l)}</div>
      <div class="mx-form" data-r style="--d:1">${quizBox(l)}</div>
    </div>
  </section>
  </div>`;

// the video audit's "how it works" on the free-audit page (video half only; its questions follow in a FAQ block)
export const videoHow = (l = 'hu') => { const U = L3[lang(l)]; return `  <!-- how the video audit works (video-audit.md) -->
  <section class="ss-how" aria-labelledby="ss-how-h">
    <div class="wrap">
      <div class="mx-head center"><p class="mx-eyebrow" data-r>${U.howK}</p><h2 class="mx-h2" id="ss-how-h" data-r>${U.howH}</h2></div>
      <ol class="ss-how-list" data-r>${VIDEOS[lang(l)].how(days(l)).map(([b, x]) => `<li><b>${b}</b> ${x}</li>`).join('')}</ol>
    </div>
  </section>`; };
// the video audit's four questions, in the shape site/templates.mjs's FAQ block takes (each language's own words)
export const videoFaq = (l = 'hu') => VIDEOS[lang(l)].faq(days(l)).map(([q, a]) => ({ q: { hu: q, en: q, es: q }, a: { hu: a, en: a, es: a } }));

// what first.js needs to know on a page of this language (window.SS_FIRST): the forms of the language (the Hungarian
// ones, or those with _en and _es, tools/pulse-setup.mjs), the links, the source question, the small words
const FORM_KEYS = ['video', 'quizLow', 'quizMid', 'quizHigh', 'guide', 'news'];
export const formsFor = (l, forms = CONFIG.forms) => Object.fromEntries(FORM_KEYS.map(k => [k, lang(l) === 'hu' ? forms[k] : forms[`${k}_${l}`]]).filter(([, v]) => v));
// pop: the domain has the pop-up somewhere (socialstream.hu's Hungarian pages; its English pages share their storage),
// so a sign-up marks it done; socialstream.es has none and stores nothing (it has no cookie banner)
const firstCfg = l => { const U = L3[lang(l)]; return { forms: formsFor(l), booking: CONFIG.booking, guide: lang(l) === 'hu' ? CONFIG.guide : null, privacy: U.privacy, audit: U.audit, heard: heardFor(l),
  pop: lang(l) !== 'es', t: { fail429: U.fail429, fail: U.fail, sending: U.sending, privacy: VIDEOS[lang(l)].privacy } }; };

// ---------- the pop-up with the free guide ----------
// The words are lead-magnet.md's pop-up, except its consent sentence, which tied the download to the newsletter: the
// guide now goes to any address, and the newsletter is the separate, unticked box of the quiz (NEWS_CONSENT), which
// first.js sends to its own Pulse form only when ticked (COPY.md, the review of 2026-12-10).
const X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
export const GUIDE = {
  eyebrow: 'Ingyenes letöltés',
  h: 'Az első másodperc dönt. Itt a nyitások tára.',
  p: '12 nyitómondat-minta rövid videókhoz, példával és tanáccsal, hogy mikor melyiket használd. Plusz egy egyoldalas ellenőrzőlista, amit posztolás előtt végigfuthatsz.',
  email: 'E-mail-címed', btn: 'Kérem az ingyenes útmutatót',
  small: 'Nem küldünk spamet. Csak az e-mail-címedet kérjük.',
  thanks: 'Elküldtük. Nézd meg a bejövő leveleid között, és a Promóciók vagy Spam mappát is, ha nem látod.',
  now: 'Itt azonnal is letöltheted:', dl: 'Letöltöm (PDF)',
};
export const popup = () => `<div class="ss-pop" id="ss-pop" hidden>
  <div class="ss-pop-back" data-ss-close></div>
  <div class="ss-pop-box" role="dialog" aria-modal="true" aria-labelledby="ss-pop-h" aria-describedby="ss-pop-d" tabindex="-1">
    <button class="ss-pop-x" type="button" data-ss-close aria-label="Bezárás">${X}</button>
    <p class="eyebrow">${GUIDE.eyebrow}</p>
    <h2 id="ss-pop-h">${GUIDE.h}</h2>
    <p class="ss-pop-d" id="ss-pop-d">${GUIDE.p}</p>
    <form class="ss-form" data-ss-form="guide" method="post" novalidate>
      <div class="field"><label for="g-email">${GUIDE.email}</label><input id="g-email" name="email" type="email" autocomplete="email" required data-err="${esc(QUIZ.gate.errMail)}" aria-describedby="g-email-e"><span class="err" id="g-email-e"></span></div>
      <label class="ss-check"><input type="checkbox" name="news" value="yes"><span>${NEWS_CONSENT}</span></label>
      <div class="ss-hp" aria-hidden="true"><label for="g-hp">Ezt hagyd üresen</label><input id="g-hp" name="__hp" tabindex="-1" autocomplete="off"></div>
      <div class="actions">
        <button class="btn" type="submit"><span>${GUIDE.btn}</span>${ARROW}</button>
        <p class="hint">${GUIDE.small} Részletek az ${privacyLink('adatkezelési tájékoztatóban')}.</p>
      </div>
      <div class="sending" hidden><i></i><span>Küldjük…</span></div>
      <div class="sent" hidden tabindex="-1"><b>${GUIDE.thanks}</b><span>${GUIDE.now}</span><a class="btn" href="${esc(CONFIG.guide)}" download data-ss-dl><span>${GUIDE.dl}</span>${ARROW}</a><span class="ss-news-note" hidden data-done="${esc(QUIZ.news.done)}" data-fail="${esc(QUIZ.news.fail)}"></span></div>
      <p class="err ss-fail" role="alert" hidden></p>
    </form>
  </div>
</div>`;

// ---------- the head: the cookie banner first, then what waits for it ----------
// consent.js is Pulse's own banner (server/widget/consent-banner.js), with this config: the same cookie and the same
// sub-account as Pulse's pages on this domain (the booking page), so one choice counts on both once Pulse's banner is
// on for the sub-account. The words are Pulse's own Hungarian (in the site's informal voice) and English ones
// (server/i18n.js), without the marketing sentence while there is no pixel.
const BANNER_T = {
  hu: {
    title: 'Sütiket használunk',
    body: { both: 'Az oldal működéséhez szükséges sütiket használjuk. A hozzájárulásoddal statisztikai sütiket is használunk, hogy lássuk, hogyan használják a látogatók az oldalt, valamint marketingsütiket a hirdetéseink méréséhez és személyre szabásához. A döntésed bármikor megváltoztathatod az oldal alján található „Süti-beállítások” linkkel.',
      stats: 'Az oldal működéséhez szükséges sütiket használjuk. A hozzájárulásoddal statisztikai sütiket is használunk, hogy lássuk, hogyan használják a látogatók az oldalt. A döntésed bármikor megváltoztathatod az oldal alján található „Süti-beállítások” linkkel.' },
    accept: 'Összes elfogadása', reject: 'Összes elutasítása', more: 'Beállítások', save: 'Választásom mentése',
    privacy: 'Adatkezelési tájékoztató', link: 'Süti-beállítások', always: 'Mindig aktív',
    necessary: ['Szükséges', 'Az oldal működéséhez kellenek, például ezek jegyzik meg ezt a választást is. Nem kapcsolhatók ki.'],
    statistics: ['Statisztika', 'Megmutatják, hogyan használják a látogatók az oldalt, például a Google Analytics segítségével.'],
    marketing: ['Marketing', 'A hirdetések mérésére és személyre szabására szolgálnak, például a Facebook (Meta) Pixel vagy a Google Ads.'],
  },
  en: {
    title: 'We use cookies',
    body: { both: 'We use the cookies this site needs to work. With your consent we also use statistics cookies, to see how visitors use the site, and marketing cookies, to measure and personalise our ads. You can change your choice at any time with the “Cookie settings” link at the bottom of the page.',
      stats: 'We use the cookies this site needs to work. With your consent we also use statistics cookies, to see how visitors use the site. You can change your choice at any time with the “Cookie settings” link at the bottom of the page.' },
    accept: 'Accept all', reject: 'Reject all', more: 'Settings', save: 'Save my choices',
    privacy: 'Privacy notice', link: 'Cookie settings', always: 'Always on',
    necessary: ['Necessary', 'Needed for the site to work, for example to remember this choice. They can’t be switched off.'],
    statistics: ['Statistics', 'Show how visitors use the site, for example with Google Analytics.'],
    marketing: ['Marketing', 'Measure and personalise ads, for example with the Facebook (Meta) Pixel or Google Ads.'],
  },
};
// JSON inside a <script>: "<" and the two line separators escaped, so no text can end the script early
const json = o => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

// The split's pick, before the first paint (so the page never shows the other half first). Two things, kept apart:
// - data-step: the half shown: ?lepes=video|kviz in the address, else the ss_step cookie, else a coin toss;
// - data-step-arm: the half the visitor counts for in the test: the ss_step cookie (set only with consent to
//   statistics, first.js), else this visit's coin toss. A ?lepes link shows a half without making it the arm, so an
//   ad or an email that names a half, or the quiz's offer of the video audit, never moves anyone between the halves.
// data-step-how: "kept" (the cookie), "link" (no cookie, a ?lepes link) or "random".
const STEP_SCRIPT = `(function(d){var q=(location.search.match(/[?&]lepes=(video|kviz)(?:&|$)/)||[])[1],c=(document.cookie.match(/(?:^|;\\s*)ss_step=(video|quiz)(?:;|$)/)||[])[1],s=q?(q==='kviz'?'quiz':'video'):c||(Math.random()<0.5?'video':'quiz');d.setAttribute('data-step',s);d.setAttribute('data-step-arm',c||(q?'':s));d.setAttribute('data-step-how',c?'kept':q?'link':'random');}(document.documentElement));`;

// l: the page's language. socialstream.hu's pages (hu, en) carry the cookie banner and the tags; socialstream.es's (es)
// only the first steps, with no banner and no tracking (none there before its own legal pages are approved). first: the
// split's pick and the forms' ids too (the pages with a first step; not the legal pages)
export function headExtra(l, { first: withFirst = true } = {}) {
  const c = CONFIG, T0 = BANNER_T[l === 'hu' ? 'hu' : 'en'], t = { ...T0, body: c.metaPixel ? T0.body.both : T0.body.stats };
  const first = withFirst ? `
<script>${STEP_SCRIPT}</script>
<script>window.SS_FIRST = ${json(firstCfg(l))};</script>` : '';
  if (l === 'es') return withFirst ? `<link rel="stylesheet" href="/first.css">${first}` : '';
  // no pixel, no marketing question: the banner asks only for what the page would run; its privacy link in the page's language
  const banner = { loc: c.pulseLoc, rev: c.consentRev, cats: c.metaPixel ? ['statistics', 'marketing'] : ['statistics'], days: 182, privacy: L3[lang(l)].privacy, t };
  return `<link rel="stylesheet" href="/first.css">
<!-- the cookie banner first (consent.js, Pulse's own); the Google tag and the Meta pixel wait in their templates
     until the visitor allows statistics or marketing (site/first.mjs) -->
<script>window.SS_CONSENT = ${json(banner)};</script>
<script src="/consent.js"></script>
<template data-pulse-consent="statistics"><script async src="https://www.googletagmanager.com/gtag/js?id=${esc(c.googleTag)}"></script>
<script>window.dataLayer = window.dataLayer || []; function gtag() { dataLayer.push(arguments); } gtag('js', new Date()); gtag('config', ${json(c.googleTag)});</script></template>
${c.metaPixel ? `<template data-pulse-consent="marketing"><script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set', 'autoConfig', false, ${json(c.metaPixel)}); fbq('init', ${json(c.metaPixel)}); fbq('track', 'PageView');</script></template>` : ''}${first}`;
}
