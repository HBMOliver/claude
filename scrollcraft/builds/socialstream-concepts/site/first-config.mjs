// Every id and address the first steps and the tracking use, in one place (since 2026-12-10).
//
// LIVE: what socialstream.hu talks to. The Meta dataset and the Google Analytics property were made on 2026-12-10
// (the session's notes); the Pulse sub-account is SocialStream's on crm.hbmarketing.hu. The forms are made in Pulse
// by tools/pulse-setup.mjs (or by hand with the same field ids, see README), and their ids go here. A value still
// 'TODO' stops tools/site.mjs, so the site can't go live with a form that saves nothing.
//
// PREVIEW: SS_PREVIEW=<file> takes the ids from that JSON file instead, as tools/pulse-setup.mjs writes it for a local
// copy of Pulse (a socialstream.localhost domain there). A preview build is for testing only: tools/site.mjs writes it
// to dist/site-preview and never to dist/site.
import fs from 'node:fs';

// The live sub-account's id is kept out of the repository: SS_PULSE_LOC in the environment, or site/first-config.local.json
// (git-ignored) as {"pulseLoc": "loc_…"} on the machine that builds the live site. Without either it is 'TODO', which
// stops a live build (todo() below) and tools/pulse-setup.mjs --print-live.
const LOCAL_FILE = new URL('./first-config.local.json', import.meta.url);
const LOCAL = fs.existsSync(LOCAL_FILE) ? JSON.parse(fs.readFileSync(LOCAL_FILE, 'utf8')) : {};

export const LIVE = {
  // Pulse: the sub-account the forms belong to, which also keys the consent cookie (pulse_consent, see consent.js)
  pulseLoc: process.env.SS_PULSE_LOC || LOCAL.pulseLoc || 'TODO',
  // Meta dataset "SocialStream" in the SocialStream business portfolio. The owner's call (2026-12-10): the audit says no
  // ad pixel until there is an ad budget, the original task and business.md's parked test plan install it first. null
  // switches it off everywhere: no pixel, and the cookie banner stops asking about marketing.
  // Off since 2026-12-10 at the marketing session's request, until the owner decides; his dataset is '1194451270207384'.
  metaPixel: null,
  // Google Analytics 4: account "SocialStream", property "socialstream.hu", web stream https://socialstream.hu
  googleTag: 'G-TQ19S4WB5J',
  // Pulse forms (Sites → Forms), one per first step; the quiz has one per score band, so each sends its own reply;
  // "news" is the newsletter's own form, sent only when its box is ticked (the quiz and the pop-up)
  forms: { video: 'TODO', quizLow: 'TODO', quizMid: 'TODO', quizHigh: 'TODO', guide: 'TODO', news: 'TODO',
    // the English and Spanish pages' own (2026-12-10): the same forms, each language's words and emails
    video_en: 'TODO', quizLow_en: 'TODO', quizMid_en: 'TODO', quizHigh_en: 'TODO', news_en: 'TODO',
    video_es: 'TODO', quizLow_es: 'TODO', quizMid_es: 'TODO', quizHigh_es: 'TODO', news_es: 'TODO' },
  // where a high quiz score is invited to book: the sub-account's "Discovery Call" calendar, live on 2026-12-10
  booking: '/book/socialstream/discovery-call',
  // the privacy notice (site/privacy.mjs); the cookie banner, the forms and the footer link to it
  privacy: '/adatkezelesi-tajekoztato/',
  // the cookie banner asks everyone again when this moves later (a change in what it asks, or in the notice)
  consentRev: '2026-12-10T00:00:00.000Z',
  // the free download behind the pop-up ("Az első másodperc", tools/guide.html)
  guide: '/assets/az-elso-masodperc.pdf',
  // the owner's to decide (video-audit.md, "[X munkanap]"): in how many working days the video goes out; the page and
  // the confirmation email show "[X] munkanapon" until then
  videoDays: null,
  // the company line under the quiz's result email (quiz.md, "[CÉGADATOK]"): socialstream.hu is run by Hütter Olivér EV
  // (the owner's decision 11, 2026-12-10), so "Hütter Olivér egyéni vállalkozó · <seat> · Adószám: <tax number>" once the
  // owner gives the seat and the number, as in the privacy notice
  // per language since 2026-12-10: the English quiz email's "[COMPANY DETAILS]" and the Spanish "[DATOS DE LA
  // EMPRESA]"; which entity runs the English pages is decision 11's to settle (quiz-en.md says Hologram Advertising OÜ)
  company: { hu: 'TODO', en: 'TODO', es: 'TODO' },
};

const file = process.env.SS_PREVIEW;
export const PREVIEW = file ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
export const CONFIG = PREVIEW ? { ...LIVE, ...PREVIEW, forms: { ...LIVE.forms, ...PREVIEW.forms } } : LIVE;

// every form the pages send to, by name (a key deleted by mistake is missing, not skipped): six Hungarian, five each
// in English and Spanish (no guide); and the languages that need a company line
export const FORM_KEYS = ['video', 'quizLow', 'quizMid', 'quizHigh', 'guide', 'news',
  ...['en', 'es'].flatMap(l => ['video', 'quizLow', 'quizMid', 'quizHigh', 'news'].map(k => `${k}_${l}`))];
export const LANGS = ['hu', 'en', 'es'];

// what is still missing for the live site (tools/site.mjs stops on any of it)
export const todo = (c = CONFIG) => [
  ...FORM_KEYS.filter(k => !/^frm_[\w-]+$/.test((c.forms || {})[k] || '')).map(k => `forms.${k}`),
  ...['pulseLoc', 'googleTag', 'booking', 'privacy'].filter(k => !c[k] || /TODO/.test(c[k])),
  ...LANGS.filter(l => !(c.company || {})[l] || /TODO/.test(c.company[l])).map(l => `company.${l}`),
  ...(c.metaPixel !== null && !/^\d{10,20}$/.test(String(c.metaPixel)) ? ['metaPixel'] : []),
  ...(Number.isInteger(c.videoDays) && c.videoDays > 0 ? [] : ['videoDays']),
];
