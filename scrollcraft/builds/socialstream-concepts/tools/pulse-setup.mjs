// The Pulse side of the first steps (site/first.mjs, first.js): the custom fields and the sixteen forms (six Hungarian,
// since 2026-12-10 five English and five Spanish), each made with the field ids first.js sends, its tags, its consent
// sentence and its emails.
// No visitor's own words reach anyone else by email: the replies are fixed text, Pulse's "copy of the answers" is off,
// and the quiz's result email merges only answers Pulse checks against a fixed list (the score, and each fix's title
// and text from site/quiz.mjs: radio fields, whose other values Pulse refuses). The video confirmation does not repeat
// the link that was sent, so the form can't mail a stranger a link of the sender's choosing.
//
//   PULSE_EMAIL=… PULSE_PASSWORD=… node tools/pulse-setup.mjs http://127.0.0.1:5391 [--zip dist/site-preview.zip] [--zip-es dist/site-es-preview.zip] [--out dist/pulse-preview.json]
//
// On a local copy of Pulse (tools/pulse-preview.mjs; never the owner's own folder, whose `npm run seed` wipes its
// database) it signs in with that copy's demo login (pulse-crm server/seed.js; given in the environment, so it is not
// written here), makes a "SocialStream" sub-account (English, like the live one) with the domain socialstream.localhost
// (and socialstream-es.localhost for the Spanish site), the fields and the forms, reads each form back to check Pulse
// kept every word, writes their ids for SS_PREVIEW (site/first-config.mjs), and with --zip uploads a built site to the
// first domain (--zip-es the Spanish to the second), which is then the preview.
// The live Pulse is never touched from here: its forms are made with the same FIELDS and forms() from the owner's own
// signed-in session, with their yes (--print-live, README "Going live").
import fs from 'node:fs';
import { VIDEO_CONSENT, HEARD, VIDEOS, days } from '../site/first.mjs';
import { QUIZ, QUIZZES, NEWS_CONSENT, FIX_TITLES, FIX_TEXTS, fixLists } from '../site/quiz.mjs';

export const FIELDS = [
  { name: 'Audit link', data_type: 'text' },
  { name: 'First step', data_type: 'text' },
  { name: 'Quiz score', data_type: 'number' },
  { name: 'Quiz answers', data_type: 'textarea' },
  ...[1, 2, 3].flatMap(n => [{ name: `Quiz fix ${n}`, data_type: 'text' }, { name: `Quiz fix ${n} text`, data_type: 'textarea' }]),
  // where the lead came from (the owner's decision of 2026-12-10): their own answer, and the first visit's source
  { name: 'Heard about us', data_type: 'text' }, { name: 'First source', data_type: 'text' }, { name: 'First medium', data_type: 'text' },
  { name: 'First campaign', data_type: 'text' }, { name: 'Landing page', data_type: 'text' }, { name: 'Language', data_type: 'text' },
].map(f => ({ ...f, folder: 'Weboldal' }));

const common = [{ id: 'step', type: 'hidden', label: 'Első lépés', custom_key: 'first_step' }, { id: 'source', type: 'source', label: 'Forrás' },
  // the first visit's source (first.js: the page's own, or the first page's while the visitor allows statistics)
  { id: 'first_source', type: 'hidden', label: 'Első forrás', custom_key: 'first_source' }, { id: 'first_medium', type: 'hidden', label: 'Első csatorna', custom_key: 'first_medium' },
  { id: 'first_campaign', type: 'hidden', label: 'Első kampány', custom_key: 'first_campaign' }, { id: 'landing', type: 'hidden', label: 'Érkezési oldal', custom_key: 'landing_page' },
  { id: 'lang', type: 'hidden', label: 'Nyelv', custom_key: 'language' }];
// "Honnan hallottál rólunk?", required on the video audit and the quiz; Pulse takes only these answers
const heard = { id: 'heard', type: 'radio', label: HEARD.label, required: true, options: HEARD.options, custom_key: 'heard_about_us' };
const email = { id: 'email', type: 'email', label: 'E-mail', required: true };
const reply = (subject, body) => ({ on: true, include_answers: false, subject, body });
const team = (on, subject) => ({ on, to: 'hello@socialstream.hu', subject });
const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => String(lo + i));

// Every form, in every language: the Hungarian (huForms), and since 2026-12-10 the English and Spanish (intlForms, keys
// with _en and _es). origins: { hu, en, es }, the addresses the emails link to (socialstream.hu for Hungarian and
// English, socialstream.es for Spanish, or the local preview's); company: { hu, en, es }, the line under the quiz email;
// the rest as in site/first-config.mjs (booking, guide, privacy, videoDays)
export function forms({ origins, company, ...cfg }) {
  return { ...huForms({ ...cfg, origin: origins.hu, company: company.hu }), ...intlForms('en', { ...cfg, origin: origins.en, company: company.en }), ...intlForms('es', { ...cfg, origin: origins.es, company: company.es }) };
}

// the Hungarian forms (the assets video-audit.md, quiz.md, lead-magnet.md)
function huForms({ origin, booking, guide, privacy, videoDays, company }) {
  const days = videoDays ? `${videoDays} munkanapon` : '[X] munkanapon';
  const foot = '\n\n---\n';
  // the quiz's three bands (quiz.md, sections 4 and 6): one form each, so each has its own result email
  const offers = {
    guide: `Itt még nem az ügynökség a következő lépés, és ez rendben van. Kérd el az ingyenes letölthető anyagot: ${origin}${guide}. A hírlevelünkben gyakorlati tanácsokat írunk arról, hogyan indulj el magad.\nEgy kurzus is készül azoknak, akik még nem állnak készen az ügynökségre. Még nem kapható. Ha bejelölted a hírlevél négyzetet, szólunk, amikor kész van.`,
    video: `Küldd el a weboldalad vagy egy hirdetésed linkjét, és küldünk vissza egy 5 perces képernyőfelvételt arról, mit látunk és mit javítanánk. Nincs hívás, nincs kötelezettség: ${origin}/ingyenes-audit/?lepes=video#audit`,
    booking: `Ha szeretnéd, beszéljünk. Megnézzük, hol tartasz, és őszintén megmondjuk, miben tudunk segíteni, és miben nem. Nincs kötelezettség: ${origin}${booking}\nNéhány szó rólunk: 2022 óta több mint 300M Ft hirdetési büdzsét kezeltünk, a videótól a hirdetésig egy csapat dolgozik a márkádon.`,
  };
  const fix = n => `${n}. {{contact.custom.quiz_fix_${n}}}\n{{contact.custom.quiz_fix_${n}_text}}`;
  const quiz = (b, lo, tag, hot) => ({
    name: `Weboldal: kvíz, ${b.name}`,
    fields: [email, heard,
      { id: 'quiz_score', type: 'radio', label: 'Kvíz pontszám', required: true, options: range(lo, b.max), custom_key: 'quiz_score' },
      ...[1, 2, 3].flatMap(n => [
        { id: `fix_${n}`, type: 'radio', label: `${n}. teendő`, required: true, options: FIX_TITLES, custom_key: `quiz_fix_${n}` },
        { id: `fix_${n}_text`, type: 'radio', label: `${n}. teendő szövege`, required: true, options: FIX_TEXTS, custom_key: `quiz_fix_${n}_text` }]),
      { id: 'answers', type: 'textarea', label: 'Kvíz válaszok', custom_key: 'quiz_answers' }, ...common],
    settings: { button_text: QUIZ.gate.btn, action: 'message', thank_you: 'Köszönjük!', tags: ['weboldal', 'kviz', tag], consent_text: QUIZ.gate.consent,
      emails: { team: team(hot, 'Magas kvíz pontszám a weboldalon'), reply: reply('Az eredményed: {{contact.custom.quiz_score}} a 21-ből',
        `Szia!\n\nKitöltötted a kvízünket, itt az eredményed.\n\n{{contact.custom.quiz_score}} pont a 21-ből: ${b.name}\n\n${b.text}\n\n${QUIZ.result.three}\n\n${fix(1)}\n\n${fix(2)}\n\n${fix(3)}\n\nEz a te válaszaidból készült önértékelés. Nem néztünk bele a fiókjaidba, és nem hasonlítunk másokhoz. Arra jó, hogy lásd, hol érdemes elkezdeni.\n\nMi a következő lépés?\n${offers[b.offer.to]}\n\nOlivér\nSocialStream${foot}Azért kaptad ezt a levelet, mert kitöltötted a kvízünket a socialstream.hu oldalon, és megadtad az e-mail címed.\nAz adataid törlését bármikor kérheted a hello@socialstream.hu címen. Adatkezelési tájékoztató: ${origin}${privacy}\n${company}`) } },
  });
  const [low, mid, high] = QUIZ.bands;
  return {
    video: {
      name: 'Weboldal: 5 perces videós audit',
      fields: [email, { id: 'link', type: 'text', label: 'Link, amit megnézzünk', required: true, custom_key: 'audit_link' }, heard, ...common],
      settings: { button_text: 'Kérem a videót', action: 'message', thank_you: 'Megvan. Dolgozunk rajta.', tags: ['weboldal', 'videos-audit'], consent_text: VIDEO_CONSENT,
        emails: { team: team(true, 'Új videós audit kérés a weboldalról'), reply: reply('Megkaptuk a linkedet',
          `Szia!\n\nMegkaptuk a kérésedet, köszönjük.\n\nEgy emberünk végignézi a linket, amit küldtél, és felvesz egy rövid képernyőfelvételt arról, mit javítanál. ${days} belül küldjük erre az e-mail címre.\n\nHa ezalatt eszedbe jut valami, amire figyeljünk, vagy rossz linket küldtél, egyszerűen válaszolj erre a levélre.\n\nÜdv,\nOlivér\nSocialStream\nhello@socialstream.hu${foot}Azért kaptad ezt a levelet, mert videós auditot kértél a socialstream.hu oldalon. Nem kérsz több levelet? Írj a hello@socialstream.hu címre.`) } },
    },
    quizLow: quiz(low, 0, 'kviz-alacsony', false),
    quizMid: quiz(mid, low.max + 1, 'kviz-kozepes', false),
    quizHigh: quiz(high, mid.max + 1, 'kviz-magas', true),
    // the free guide goes to any address that asks (no newsletter consent needed for it)
    guide: {
      name: 'Weboldal: Az első másodperc letöltés',
      fields: [email, ...common],
      settings: { button_text: 'Kérem az ingyenes útmutatót', action: 'message', thank_you: 'Elküldtük.', tags: ['weboldal', 'az-elso-masodperc'],
        emails: { team: team(false, ''), reply: reply('Itt van, amit kértél',
          `Szia!\n\nItt a letöltésed:\n\n${origin}${guide}\n\nMentsd el most, mert az ilyen levelek hajlamosak elveszni a postafiókban.\n\nHa kérdésed van, vagy elakadsz a letöltéssel, válaszolj erre a levélre. Ember olvassa, és igyekszünk gyorsan válaszolni.\n\nSocialStream csapata${foot}Azért kaptad ezt a levelet, mert a socialstream.hu oldalon kérted Az első másodperc útmutatót.`) } },
    },
    // the newsletter: sent only when its box was ticked, so its consent record and the "hirlevel" tag mean exactly that;
    // no email (the welcome sequence is the owner's to switch on) and no alert (the form it came with already alerted)
    news: {
      name: 'Weboldal: hírlevél',
      fields: [email, { id: 'from', type: 'hidden', label: 'Honnan' }, ...common],
      settings: { button_text: 'Feliratkozom', action: 'message', thank_you: 'Köszönjük!', tags: ['hirlevel'], consent_text: NEWS_CONSENT, notify: false,
        emails: { team: team(false, ''), reply: { on: false, include_answers: false, subject: '', body: '' } } },
    },
  };
}

// The English and Spanish forms (the assets video-audit-en.md, -es.md, quiz-en.md, -es.md): the same fields as the
// Hungarian (the same labels, so Pulse keeps one set of answer names, and the Hungarian source values), each language's
// own fix wording as the only answers the quiz takes, its consent sentences, and its emails. The changes from the
// assets, as in Hungarian (COPY.md): the confirmation doesn't repeat the link; no download exists in these languages, so
// the lowest band's email offers the video audit; the newsletter yes/no lines and the unsubscribe link are left out.
const INTL = {
  en: {
    privacy: '/en/privacy/', audit: '/en/free-audit/',
    video: { subject: 'We have your link',
      body: d => `Hi,\n\nWe have your request, thank you.\n\nA person on our team will go through the link you sent and record a short screen recording of what we would fix. We will send it to this email address ${d}.\n\nIf you think of something we should focus on, or you sent the wrong link, just reply to this email.\n\nBest,\nOlivér\nSocialStream\nhello@socialstream.hu\n\n---\nYou received this email because you asked for a video audit on our website. Do not want more emails? Write to hello@socialstream.hu.` },
    quiz: { subject: 'Your result: {{contact.custom.quiz_score}} out of 21', hello: 'Hi,\n\nYou completed our quiz, and here is your result.', score: 'out of 21', self: 'This is a self assessment built from your own answers. We did not look into your accounts, and we do not compare you with others. It is only good for seeing where to start.', next: 'What is the next step?',
      foot: (o, pr, c) => `You got this email because you completed our quiz on the SocialStream website and entered your email address.\nYou can ask for your data to be deleted at any time at hello@socialstream.hu. Privacy notice: ${o}${pr}\n${c}`,
      offers: (o, booking, audit) => ({
        video0: `The agency is not your next step yet, and that is fine. In our newsletter we write practical tips on how to get started on your own.\nA course is also on the way for people who are not ready for an agency yet. It is not available yet. If you ticked the newsletter box, we will tell you when it is ready.\nSend us the link to your website or one of your ads, and we will send you back a 5 minute screen recording of what we see and what we would improve. No call, no obligation: ${o}${audit}?lepes=video#audit`,
        video: `Send us the link to your website or one of your ads, and we will send you back a 5 minute screen recording of what we see and what we would improve. No call, no obligation: ${o}${audit}?lepes=video#audit`,
        booking: `If you like, let us talk. We look at where you are, and tell you honestly where we can help and where we cannot. No obligation: ${o}${booking}\nA few words about us: since 2022 we have managed more than €820K in ad budget, and one team works on your brand from the video to the ad. That track record was earned in Hungary, and we now work in both Hungary and on Tenerife.`,
      }) },
  },
  es: {
    privacy: '/privacidad/', audit: '/auditoria-gratuita/',
    video: { subject: 'Hemos recibido tu enlace',
      body: d => `Hola:\n\nHemos recibido tu solicitud, gracias.\n\nUna persona de nuestro equipo revisa el enlace que nos has enviado y graba una grabación de pantalla corta con lo que mejoraríamos. Te la enviamos a este mismo email ${d}.\n\nSi mientras tanto se te ocurre algo en lo que debamos fijarnos, o te has equivocado de enlace, responde a este email sin más.\n\nUn saludo,\nOlivér\nSocialStream\nhello@socialstream.hu\n\n---\nRecibes este email porque has pedido una auditoría en vídeo en socialstream.es. ¿No quieres más emails? Escribe a hello@socialstream.hu.` },
    quiz: { subject: 'Tu resultado: {{contact.custom.quiz_score}} sobre 21', hello: 'Hola:\n\nHas completado nuestro quiz. Aquí está tu resultado.', score: 'puntos sobre 21', self: 'Es una autoevaluación hecha con tus respuestas. No hemos mirado tus cuentas y no te comparamos con otros. Sirve para ver por dónde conviene empezar.', next: '¿Cuál es el siguiente paso?',
      foot: (o, pr, c) => `Recibes este email porque has completado nuestro quiz en socialstream.es y has indicado tu dirección de email.\nPuedes pedir la eliminación de tus datos en cualquier momento en hello@socialstream.hu. Política de privacidad: ${o}${pr}\n${c}`,
      offers: (o, booking, audit) => ({
        video0: `Aquí todavía no toca una agencia, y está bien. En la newsletter escribimos consejos prácticos para empezar por tu cuenta.\nTambién estamos preparando un curso para quienes aún no están listos para una agencia. Todavía no está a la venta. Si marcaste la casilla de la newsletter, te avisamos cuando esté listo.\nMándanos el enlace de tu web o de un anuncio y te devolvemos una grabación de pantalla de 5 minutos con lo que vemos y lo que cambiaríamos. Sin llamada y sin compromiso: ${o}${audit}?lepes=video#audit`,
        video: `Mándanos el enlace de tu web o de un anuncio y te devolvemos una grabación de pantalla de 5 minutos con lo que vemos y lo que cambiaríamos. Sin llamada y sin compromiso: ${o}${audit}?lepes=video#audit`,
        booking: `Si quieres, hablamos. Vemos cómo estás y te decimos con sinceridad en qué podemos ayudarte y en qué no. Sin compromiso: ${o}${booking}\nAlgo sobre nosotros: desde 2022 hemos gestionado más de 820.000 € de presupuesto publicitario, y la mayoría de los casos que publicamos en la web se consiguieron en Hungría. Del vídeo al anuncio, un solo equipo trabaja tu marca.`,
      }) },
  },
};
function intlForms(l, { origin, booking, videoDays, company }) {
  const X = INTL[l], Q = QUIZZES[l], { titles, texts } = fixLists(l), d = days(l), tagged = t => [...t, l], name = n => `Weboldal ${l.toUpperCase()}: ${n}`;
  const offers = X.quiz.offers(origin, booking, X.audit);
  const fix = n => `${n}. {{contact.custom.quiz_fix_${n}}}\n{{contact.custom.quiz_fix_${n}_text}}`;
  const quiz = (b, lo, tag, hot) => ({
    name: name(`kvíz, ${b.name}`),
    fields: [email, heard,
      { id: 'quiz_score', type: 'radio', label: 'Kvíz pontszám', required: true, options: range(lo, b.max), custom_key: 'quiz_score' },
      ...[1, 2, 3].flatMap(n => [
        { id: `fix_${n}`, type: 'radio', label: `${n}. teendő`, required: true, options: titles, custom_key: `quiz_fix_${n}` },
        { id: `fix_${n}_text`, type: 'radio', label: `${n}. teendő szövege`, required: true, options: texts, custom_key: `quiz_fix_${n}_text` }]),
      { id: 'answers', type: 'textarea', label: 'Kvíz válaszok', custom_key: 'quiz_answers' }, ...common],
    settings: { button_text: Q.gate.btn, action: 'message', thank_you: Q.gate.h, tags: tagged(['weboldal', 'kviz', tag]), consent_text: Q.gate.consent,
      emails: { team: team(hot, `Magas kvíz pontszám a weboldalon (${l.toUpperCase()})`), reply: reply(X.quiz.subject,
        `${X.quiz.hello}\n\n{{contact.custom.quiz_score}} ${X.quiz.score}: ${b.name}\n\n${b.text}\n\n${Q.result.three}\n\n${fix(1)}\n\n${fix(2)}\n\n${fix(3)}\n\n${X.quiz.self}\n\n${X.quiz.next}\n${b.k === 'quizLow' ? offers.video0 : offers[b.offer.to]}\n\nOlivér\nSocialStream\n\n---\n${X.quiz.foot(origin, X.privacy, company)}`) } },
  });
  const [low, mid, high] = Q.bands;
  return {
    [`video_${l}`]: {
      name: name('5 perces videós audit'),
      fields: [email, { id: 'link', type: 'text', label: 'Link, amit megnézzünk', required: true, custom_key: 'audit_link' }, heard, ...common],
      settings: { button_text: VIDEOS[l].form.btn, action: 'message', thank_you: VIDEOS[l].thanks(d).h, tags: tagged(['weboldal', 'videos-audit']), consent_text: VIDEOS[l].consent,
        emails: { team: team(true, `Új videós audit kérés a weboldalról (${l.toUpperCase()})`), reply: reply(X.video.subject, X.video.body(d)) } },
    },
    [`quizLow_${l}`]: quiz(low, 0, 'kviz-alacsony', false),
    [`quizMid_${l}`]: quiz(mid, low.max + 1, 'kviz-kozepes', false),
    [`quizHigh_${l}`]: quiz(high, mid.max + 1, 'kviz-magas', true),
    [`news_${l}`]: {
      name: name('hírlevél'),
      fields: [email, { id: 'from', type: 'hidden', label: 'Honnan' }, ...common],
      settings: { button_text: Q.news.btn, action: 'message', thank_you: Q.news.done, tags: tagged(['hirlevel']), consent_text: Q.newsConsent, notify: false,
        emails: { team: team(false, ''), reply: { on: false, include_answers: false, subject: '', body: '' } } },
    },
  };
}

// every [placeholder] the forms' words still carry ("[X] munkanapon", "[CÉGADATOK]"): a live setup refuses them
export const placeholders = defs => [...new Set(JSON.stringify(defs).match(/\[[A-ZÁÉÍÓÖŐÚÜŰ][^\]]*\]/g) || [])];

// Pulse keeps a form only as far as its limits go (an option up to 200 characters, an email up to 10,000): the words
// it kept, compared with the words sent; [] when every one is there.
export function lost(def, got) {
  const out = [], f = new Map((got.fields || []).map(x => [x.id, x]));
  for (const d of def.fields) {
    const g = f.get(d.id);
    if (!g) out.push(`field ${d.id} missing`);
    else if (d.options && JSON.stringify(g.options) !== JSON.stringify(d.options)) out.push(`field ${d.id}: options changed`);
  }
  const ds = def.settings, gs = got.settings || {};
  if ((ds.consent_text || '') !== (gs.consent_text || '')) out.push('consent_text changed');
  for (const k of ['subject', 'body']) if ((ds.emails.reply[k] || '') !== (gs.emails?.reply?.[k] || '')) out.push(`reply ${k} changed`);
  return out;
}

// ---------- the live Pulse: a snippet for the owner's own signed-in session ----------
// `node tools/pulse-setup.mjs --print-live` prints JavaScript to run on https://crm.hbmarketing.hu while signed in
// as an agency admin (the browser's console, or a helper with the owner's yes): it makes the fields and the forms in
// the SocialStream sub-account (or updates forms of the same name), reads each back, and prints the ids for
// site/first-config.mjs. It uses the app's own calls and cookie; no key or password is needed or printed. It refuses
// while a form's words still carry a [placeholder] (the video's working days, the company line).
export const LIVE_ORIGINS = { hu: 'https://socialstream.hu', en: 'https://socialstream.hu', es: 'https://socialstream.es' };
export function liveSnippet({ loc, origins = LIVE_ORIGINS, ...cfg }) {
  const defs = forms({ origins, ...cfg });
  return `(async () => {
  const L = '/api/l/${loc}', H = { 'content-type': 'application/json', 'x-pulse': '1' };
  const call = async (m, p, b) => { const r = await fetch(p, { method: m, headers: H, credentials: 'same-origin', body: b ? JSON.stringify(b) : undefined }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(m + ' ' + p + ': ' + (j.error || r.status)); return j; };
  const lost = ${lost.toString()};
  for (const f of ${JSON.stringify(FIELDS)}) await call('POST', L + '/custom-fields', f).catch(e => { if (!/exists/.test(e.message)) throw e; });
  const have = await call('GET', L + '/forms'), defs = ${JSON.stringify(defs)}, ids = {};
  for (const [k, d] of Object.entries(defs)) {
    let f = have.find(x => x.name === d.name);
    if (!f) f = await call('POST', L + '/forms', { name: d.name, fields: d.fields });
    await call('PUT', L + '/forms/' + f.id, { name: d.name, fields: d.fields, settings: d.settings });
    const bad = lost(d, await call('GET', L + '/forms/' + f.id));
    if (bad.length) throw new Error(d.name + ': ' + bad.join('; '));
    ids[k] = f.id;
  }
  console.log('forms for site/first-config.mjs:', JSON.stringify(ids));
  return ids;
})();`;
}

// ---------- the local run ----------
async function main() {
  const { LIVE, LANGS } = await import('../site/first-config.mjs');
  const cfg = { booking: LIVE.booking, guide: LIVE.guide, privacy: LIVE.privacy, videoDays: LIVE.videoDays, company: LIVE.company };
  if (process.argv.includes('--print-live')) {
    const names = { '[X]': 'videoDays', '[CÉGADATOK]': 'company.hu', '[COMPANY DETAILS]': 'company.en', '[DATOS DE LA EMPRESA]': 'company.es' };
    // every language's company line by name: one deleted by mistake is missing, not skipped (its email would say "undefined")
    const left = [...new Set([...placeholders(forms({ origins: LIVE_ORIGINS, ...cfg })).map(x => names[x] || x), ...LANGS.filter(l => !(LIVE.company || {})[l] || /TODO/.test(LIVE.company[l])).map(l => `company.${l}`),
      ...(/^loc_[\w-]+$/.test(LIVE.pulseLoc || '') ? [] : ['pulseLoc (SS_PULSE_LOC or site/first-config.local.json)'])])];
    if (left.length) throw new Error(`not ready for the live Pulse; still to fill in site/first-config.mjs: ${left.join(', ')}`);
    console.log(liveSnippet({ loc: LIVE.pulseLoc, ...cfg }));
    return;
  }
  const [base, ...rest] = process.argv.slice(2);
  const arg = k => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : null; };
  if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base || '')) throw new Error('usage: PULSE_EMAIL=… PULSE_PASSWORD=… node tools/pulse-setup.mjs http://localhost:<port> [--zip file] [--out file]  (a local copy of Pulse only)');
  const { PULSE_EMAIL: user, PULSE_PASSWORD: pass } = process.env;
  if (!user || !pass) throw new Error('set PULSE_EMAIL and PULSE_PASSWORD to the local copy\'s demo login (pulse-crm server/seed.js)');
  // the Spanish site gets its own local domain, as socialstream.es has its own (its forms' emails link there)
  const port = new URL(base).port || '80', host = 'socialstream.localhost', hostEs = 'socialstream-es.localhost', origin = `http://${host}:${port}`, originEs = `http://${hostEs}:${port}`;
  let cookie = '';
  const api = async (method, path, body, raw) => {
    const r = await fetch(base + path, { method, headers: { cookie, 'x-pulse': '1', ...(raw ? { 'content-type': 'application/zip', 'x-file-name': 'site.zip' } : body ? { 'content-type': 'application/json' } : {}) }, body: raw || (body ? JSON.stringify(body) : undefined) });
    const set = r.headers.getSetCookie?.() || []; if (set.length) cookie = set.map(c => c.split(';')[0]).join('; ');
    const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; }
    if (!r.ok) { const e = new Error(`${method} ${path}: ${r.status} ${typeof j === 'string' ? j.slice(0, 200) : j.error || JSON.stringify(j).slice(0, 200)}`); e.status = r.status; e.body = j; throw e; }
    return j;
  };
  await api('POST', '/api/auth/login', { email: user, password: pass });
  const locs = await api('GET', '/api/agency/locations');
  const list = Array.isArray(locs) ? locs : locs.locations || [];
  // Pulse CRM itself, not one of its sister apps that share its sign-in and agency routes (Pulse Social and Pulse Spaces
  // answered the two calls above on 2026-12-10): only the CRM has a sub-account's forms. Nothing is written before this.
  await api('GET', `/api/l/${list[0]?.id}/forms`).catch(e => { throw new Error(`${base} is not Pulse CRM (no forms route: ${e.message}); stop and check the port`); });
  let loc = list.find(l => l.name === 'SocialStream');
  if (!loc) loc = await api('POST', '/api/agency/locations', { name: 'SocialStream', language: 'en', timezone: 'Europe/Budapest', country: 'HU' });
  const L = `/api/l/${loc.id}`;
  const doms = await api('GET', `${L}/domains`);
  let dom = (Array.isArray(doms) ? doms : doms.domains || []).find(d => d.name === host);
  if (!dom) dom = await api('POST', `${L}/domains`, { name: host });
  let domEs = (Array.isArray(doms) ? doms : doms.domains || []).find(d => d.name === hostEs);
  if (!domEs) domEs = await api('POST', `${L}/domains`, { name: hostEs });
  for (const f of FIELDS) await api('POST', `${L}/custom-fields`, f).catch(e => { if (!/exists/.test(e.message)) throw e; });
  // a "Discovery Call" calendar, as on the live sub-account, so the quiz's booking link opens a real page here too
  const cals = await api('GET', `${L}/calendars`).catch(() => []);
  let cal = (Array.isArray(cals) ? cals : cals.calendars || []).find(c => c.name === 'Discovery Call');
  if (!cal) cal = await api('POST', `${L}/calendars`, { name: 'Discovery Call', duration_min: 30 }).catch(() => null);
  const booking = cal?.slug ? `/book/${loc.slug}/${cal.slug}` : '/book/socialstream/discovery-call';
  // the preview shows what the owner hasn't decided yet as visible placeholders
  const PH = { hu: '[CÉGADATOK]', en: '[COMPANY DETAILS]', es: '[DATOS DE LA EMPRESA]' };
  const company = Object.fromEntries(Object.entries(cfg.company).map(([k, v]) => [k, /TODO/.test(v) ? PH[k] : v]));
  const defs = forms({ ...cfg, origins: { hu: origin, en: origin, es: originEs }, booking, company });
  const have = await api('GET', `${L}/forms`);
  const ids = {};
  for (const [k, def] of Object.entries(defs)) {
    let f = (Array.isArray(have) ? have : []).find(x => x.name === def.name);
    if (!f) f = await api('POST', `${L}/forms`, { name: def.name, fields: def.fields });
    await api('PUT', `${L}/forms/${f.id}`, { name: def.name, fields: def.fields, settings: def.settings });
    const bad = lost(def, await api('GET', `${L}/forms/${f.id}`));
    if (bad.length) throw new Error(`${def.name}: Pulse did not keep ${bad.join('; ')}`);
    ids[k] = f.id;
  }
  const out = arg('--out') || 'dist/pulse-preview.json';
  fs.mkdirSync(out.replace(/\/[^/]+$/, ''), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ pulseLoc: loc.id, forms: ids, booking }, null, 2) + '\n');
  console.log(`${base}: sub-account ${loc.id} (${loc.slug}), domain ${host}, forms ${JSON.stringify(ids)}, booking ${booking}; ids in ${out}` +
    (placeholders(defs).length ? `\nstill placeholders in the emails: ${placeholders(defs).join(', ')}` : ''));
  const zip = arg('--zip');
  if (zip) {
    const report = await api('PUT', `${L}/domains/${dom.id}/site`, null, fs.readFileSync(zip));
    console.log(`uploaded ${zip} to ${host}: ${JSON.stringify(report.report || {}).slice(0, 300)}\npreview: ${origin}/`);
  }
  // --zip-es: the Spanish site (dist/site-es-preview.zip) on its own local domain
  const zipEs = arg('--zip-es');
  if (zipEs) {
    const report = await api('PUT', `${L}/domains/${domEs.id}/site`, null, fs.readFileSync(zipEs));
    console.log(`uploaded ${zipEs} to ${hostEs}: ${JSON.stringify(report.report || {}).slice(0, 300)}\npreview: ${originEs}/`);
  }
}
if (import.meta.url === `file://${process.argv[1]}`) main().catch(e => { console.error(e.message); process.exit(1); });
