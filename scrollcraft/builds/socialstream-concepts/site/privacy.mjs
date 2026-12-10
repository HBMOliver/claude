// The privacy notice of socialstream.hu (/adatkezelesi-tajekoztato/, since 2026-12-10): a DRAFT, adapted from Pulse's
// own template (pulse-crm docs/gdpr/privacy-notice.hu.md, "to check with a lawyer") to what this site does: the three
// forms of the first steps, the free guide, the newsletter's own consent, the booking page, Google Analytics and the Meta
// pixel (only with consent), the cookies by name, and who processes what. The parts in [square brackets] are the
// owner's to fill in (the company's details); while any is left, tools/site.mjs builds the page only for the preview
// and stops a live build. A lawyer should read it before it goes live (the owner, 2026-12-10).
// It is one page in Hungarian, outside site/pages.mjs (whose pages are built in every language): the English pages link
// to it as "Privacy notice (in Hungarian)" until it is translated. The impresszum below is built the same way.
import { esc } from '../parts.mjs';
import { headExtra } from './first.mjs';
import { CONFIG } from './first-config.mjs';
// with the Meta pixel off (site/first-config.mjs) the notice names no marketing cookies and no Meta
const PIXEL = !!CONFIG.metaPixel;

const H = s => s; // marks text that carries markup on purpose (links, emphasis)
export const PRIVACY = {
  title: 'Adatkezelési tájékoztató',
  draft: 'TERVEZET. Közzététel előtt ügyvéddel ellenőriztetni kell. A [szögletes zárójeles] részek kitöltendők.',
  effective: 'Hatályos: [dátum]',
  sections: [
    { h: '1. Kik vagyunk', p: [
      'A SocialStream interest media ügynökség (weboldal: socialstream.hu). Az Ön személyes adatainak adatkezelője Hütter Olivér egyéni vállalkozó: ő dönt az adatok kezelésének céljáról és módjáról.',
    ], list: [
      'Székhely: [cím]',
      'Nyilvántartási szám: [szám] · Adószám: [szám]',
      H('E-mail: <a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a> · Weboldal: <a href="https://socialstream.hu/">socialstream.hu</a>'),
      'Adatvédelmi tisztviselő: [név és e-mail-cím, vagy „Adatvédelmi tisztviselő kijelölésére nem vagyunk kötelesek.”]',
    ] },
    { h: '2. Milyen célra használjuk az adatait', table: {
      head: ['Cél', 'Milyen adatok', 'Jogalap', 'Meddig őrizzük'],
      rows: [
        ['Az ingyenes videós audit elkészítése és elküldése, amit Ön kér', 'E-mail-cím, a link, amit átnézünk, a válasza arra, honnan hallott rólunk, az oldal címe, ahonnan küldte (a hozzá fűzött paraméterek nélkül), honnan érkezett az oldalra (hirdetés, kampány, másik oldal, az érkezési oldal), az oldal nyelve, az ingyenes audit melyik változatát kapta', 'Az Ön hozzájárulása, amelyet az űrlap jelölőnégyzetével ad meg (6. cikk (1) a) pont)', '[pl. az utolsó kapcsolatfelvételtől számított 24 hónapig, kivéve, ha ügyfelünk lesz]'],
        ['A kvíz eredményének megmutatása és elküldése', 'E-mail-cím, a válaszai, a pontszáma, a három teendő, a válasza arra, honnan hallott rólunk, az oldal címe, ahonnan küldte, honnan érkezett az oldalra, az ingyenes audit melyik változatát kapta', 'Az Ön hozzájárulása, amelyet a kvíz jelölőnégyzetével ad meg (6. cikk (1) a) pont)', '[pl. az utolsó kapcsolatfelvételtől számított 24 hónapig, kivéve, ha ügyfelünk lesz]'],
        ['Az ingyenes útmutató (Az első másodperc) elküldése, amit Ön kér', 'E-mail-cím, az oldal címe, ahonnan kérte, honnan érkezett az oldalra', 'Az Ön kérése: a kért anyagot küldjük el (6. cikk (1) b) pont) [ellenőrizendő]', '[pl. az utolsó kapcsolatfelvételtől számított 12 hónapig]'],
        ['Hírlevelünk, ha a külön jelölőnégyzettel feliratkozott (a kvíznél vagy az útmutatónál)', 'E-mail-cím, amihez és amikor hozzájárult, mely leveleinket nyitotta meg vagy mely linkre kattintott, valamint az Önnek küldött minden e-mail tárgya és első szavai (legfeljebb 140 karakteres előnézet)', 'Az Ön előzetes, kifejezett hozzájárulása (6. cikk (1) a) pont; a gazdasági reklámtevékenységről szóló 2008. évi XLVIII. törvény (Grt.) 6. §)', 'Amíg le nem iratkozik vagy vissza nem vonja a hozzájárulását'],
        ['A hozzájárulás nyilvántartása', 'Mikor, hol és hogyan járult hozzá, az elfogadott pontos szöveg, az oldal, az IP-címe és böngészője', 'A hozzájárulás igazolásának kötelezettsége (7. cikk (1) bekezdés) és jogos érdekünk az igényérvényesítéssel szembeni védekezésben (6. cikk (1) c) és f) pont)', 'Amíg a hozzájárulásra támaszkodunk, utána [pl. 5 évig, az általános elévülési időig]'],
        ['Időpontfoglalás és -kezelés (foglalási oldalunk)', 'Név, e-mail-cím, telefonszám, az időpont ideje és típusa, az Ön megjegyzései', 'Szerződés teljesítése, illetve az Ön kérésére a szerződés megkötését megelőző lépések (6. cikk (1) b) pont)', '[pl. az időpontot követő 24 hónapig]'],
        ['Annak megismerése, melyik csatorna hozta a megkeresését (és később a szerződést)', 'Amikor űrlapot küld: a válasza arra, honnan hallott rólunk; az érkezési cím forrást, csatornát és kampányt jelölő paraméterei (utm) vagy a hivatkozó oldal neve, és az oldal, ahol érkezett; ha hozzájárult a statisztikai sütikhez, mindez az első látogatásáról', 'Jogos érdekünk annak megismerésében, melyik hirdetésünk működik (6. cikk (1) f) pont) [ellenőrizendő]', 'Mint a kapcsolati adatlapja'],
        [PIXEL ? 'A látogatottság mérése és hirdetéseink mérése (Google Analytics, Meta pixel)' : 'A látogatottság mérése (Google Analytics)', 'A 4. pontban leírt sütik és az általuk küldött adatok: a megnyitott oldalak, az eszköz és a böngésző adatai, az IP-cím, hogy elküldött-e egy űrlapot (melyiket), az ingyenes audit melyik változatát kapta, és a kvíznél a sávja (a pontszáma és a válaszai nem). Az e-mail-címét ' + (PIXEL ? 'egyiknek sem adjuk át. A Meta pixel automatikus eseményeit kikapcsoltuk [ellenőrizendő: az automatikus bővített egyeztetés is ki van kapcsolva a Meta Események kezelőjében]' : 'nem adjuk át.'), 'Az Ön hozzájárulása (6. cikk (1) a) pont), amit a sütisávban ad meg és bármikor visszavonhat', 'A 4. pontban megadott ideig'],
        ['Annak biztosítása, hogy törlési kérése után ne keressük meg újra', 'E-mail-címének visszafejthetetlen kódja (hash)', 'Jogos érdekünk a tiltakozása tiszteletben tartásában (6. cikk (1) f) pont, 21. cikk (3) bekezdés)', 'Amíg Ön nem iratkozik fel újra'],
      ],
    }, after: [
      'Kizárólag automatizált döntést, amely Önre nézve joghatással vagy hasonlóan jelentős hatással járna, nem hozunk. A kvíz pontszámát a válaszaiból automatikusan számoljuk ki: ez csak azt dönti el, milyen javaslatokat és melyik levelünket kapja, más következménye nincs.',
      'Ha [24] hónapig semmilyen kapcsolat nem volt Önnel, az adatait automatikusan töröljük. [Törölje ezt a mondatot, ha nem kapcsolja be a Pulse adatmegőrzési szabályát.]',
    ] },
    { h: '3. Kik dolgoznak az adataival a megbízásunkból', p: [
      'Adatait nem adjuk el. Az alábbi szolgáltatók a megbízásunkból, az adatok védelmére kötelező szerződés alapján kezelik az adatokat (adatfeldolgozók):',
    ], table: {
      head: ['Szolgáltató', 'Mit végez', 'Hol'],
      rows: [
        ['[Az ügyfélnyilvántartást üzemeltető cég neve], [cím]', 'Üzemelteti ügyfélnyilvántartásunkat (Pulse), kiszolgálja a weboldalunkat, elküldi e-mailjeinket, működteti űrlapjainkat és foglalási oldalunkat', 'Magyarország'],
        ['Render Services, Inc.', 'A weboldal, az ügyfélnyilvántartás és mentéseinek tárhelye', 'Frankfurt, Németország (EU)'],
        ['Cloudflare, Inc.', 'A weboldal továbbítása és védelme (az Ön IP-címét látja), valamint az ügyfélnyilvántartás titkosított mentése 30 napig, amit nem tud elolvasni', 'EU / USA [ellenőrizendő]'],
        ['Mailgun Technologies, Inc. (Sinch)', 'E-mailek küldése és fogadása', 'EU-régió [ellenőrizendő]'],
        ['Google Ireland Limited (Google Workspace)', 'E-mail-értesítések a csapatunknak új megkeresésekről', 'EU / USA [ellenőrizendő]'],
        ['Google Ireland Limited (Google Fonts)', 'A weboldal betűtípusai: amikor az oldal betölti őket, a Google látja az IP-címét [ellenőrizendő: a betűtípusok saját tárhelyre költöztetésével ez a sor elhagyható]', 'EU / USA [ellenőrizendő]'],
        ['[Egyéb: könyvelő, saját levelezőszolgáltató]', '[mit végez]', '[hol]'],
      ],
    } },
    { p: [
      PIXEL ? 'Ha hozzájárul a statisztikai vagy a marketing-sütikhez, a Google Ireland Limited (Google Analytics, Google Ads) és a Meta Platforms Ireland Limited (Meta pixel) is kap adatokat a látogatásáról. A Meta pixellel gyűjtött adatok gyűjtéséért és továbbításáért a Metával közösen vagyunk felelősek; a további kezelésükről a Meta és a Google saját adatkezelési tájékoztatója szól [ellenőrizendő].'
        : 'Ha hozzájárul a statisztikai sütikhez, a Google Ireland Limited (Google Analytics) is kap adatokat a látogatásáról; a további kezelésükről a Google saját adatkezelési tájékoztatója szól [ellenőrizendő].',
      'Egyes szolgáltatók amerikai cégek. Ahol az adatok az EU-n kívülre kerülhetnek, a továbbítást az Európai Bizottság általános szerződési feltételei vagy az EU–USA adatvédelmi keretrendszer fedezi [szolgáltatónként ellenőrizendő]. Hatóságnak csak akkor adunk át adatot, ha jogszabály kötelez rá.',
    ] },
    { h: '4. Sütik és hasonló technológiák', p: [
      H('Amikor először megnyitja valamelyik oldalunkat, egy sütisáv megkérdezi, mely sütiket engedélyezi. Döntését bármikor megváltoztathatja az oldalak alján található <a href="#cookie-settings">Süti-beállítások</a> linkkel.'),
    ], list: [
      H('<strong>Szükséges (mindig aktív):</strong> az Ön süti-beállítása (<code>pulse_consent</code>, 6 hónap). Ha bezárja az ingyenes útmutató ablakát, a böngészője helyi tárolója 14 napig megjegyzi (<code>ss_pop</code>), hogy ne kérdezzük újra; ha valamelyik űrlapunkat elküldte, ezt tartósan megjegyzi, amíg Ön nem törli.'),
      H('<strong>Statisztika (csak az Ön hozzájárulásával):</strong> a Google Analytics sütijei (<code>_ga</code>, <code>_ga_…</code>, legfeljebb 2 évig [ellenőrizendő]), egy saját süti (<code>ss_step</code>, 6 hónap), amely megjegyzi, hogy az ingyenes audit két változata közül melyiket látta, így minden oldalon ugyanazt látja, és a böngésző helyi tárolójában az első látogatása forrása (<code>ss_first</code>: a forrás, a csatorna, a kampány és az érkezési oldal, 6 hónap), amelyet egy űrlap elküldésekor velünk is megoszt.'),
      ...(PIXEL ? [H('<strong>Marketing (csak az Ön hozzájárulásával):</strong> a Meta pixel sütijei (<code>_fbp</code>, <code>_fbc</code>, legfeljebb 90 napig [ellenőrizendő]), a Google Ads sütijei, ha hirdetünk ott (<code>_gcl_…</code>), és ügyfélnyilvántartásunk sütije (<code>pulse_c_…</code>, legfeljebb 180 nap), amely űrlapjaink kitöltése után megjegyzi Önt foglalási oldalunk számára [ellenőrizendő: csak akkor jön létre, ha ügyfélnyilvántartásunk saját sütisávja is be van kapcsolva]. Ha visszavonja a hozzájárulását, a Google és a Meta sütijeit oldalaink törlik, ügyfélnyilvántartásunk pedig nem használja tovább a sajátját.')] : []),
      H('<strong>Spamellenőrzés:</strong> egy űrlap elküldése előtt a böngészője megold egy kis számítást (ALTCHA). Ez semmit nem tárol az Ön eszközén, és csak a mi szerverünkkel beszél.'),
    ] },
    { h: '5. Az Ön jogai', p: ['Bármikor kérheti, hogy:'], list: [
      'másolatot adjunk az adatairól (egy hónapon belül elküldjük, olvasható vagy géppel olvasható fájlként);',
      'helyesbítsük őket;',
      'töröljük őket („elfeledtetéshez való jog”);',
      'korlátozzuk a kezelésüket;',
      'géppel olvasható formában Önnek vagy egy másik szolgáltatónak adjuk át őket (adathordozhatóság).',
    ], after: [
      H('Ezenkívül <strong>tiltakozhat</strong> a jogos érdeken alapuló adatkezelés ellen, a közvetlen üzletszerzés ellen pedig bármikor, és <strong>bármikor visszavonhatja a hozzájárulását</strong>: az e-mailjeinkben lévő leiratkozási linkkel, a sütiknél a Süti-beállításokban, vagy nekünk írva. A visszavonás nem érinti a korábbi adatkezelés jogszerűségét.'),
      H('Írjon a <a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a> címre. Egy hónapon belül válaszolunk. Összetett kérésnél ez további két hónappal meghosszabbodhat, erről tájékoztatjuk. Kérhetjük, hogy igazolja a személyazonosságát.'),
      H('Ha úgy véli, hogy adatait jogellenesen kezeljük, panaszt tehet a <strong>Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH)</strong>: 1055 Budapest, Falk Miksa utca 9–11.; levelezési cím: 1363 Budapest, Pf. 9.; telefon: +36 1 391 1400; ugyfelszolgalat@naih.hu; www.naih.hu [ellenőrizendő]. Bírósághoz is fordulhat; a pert a lakóhelye szerinti törvényszék előtt is megindíthatja.'),
    ] },
    { h: '6. Változások', p: ['Ha az adatkezelésünk változik, frissítjük ezt a tájékoztatót, és feltüntetjük a dátumot.'] },
  ],
};

// The impresszum (/impresszum/, since 2026-12-10, after the parent session's audit named it a go-live blocker): what the
// Hungarian e-commerce act (2001. évi CVIII. törvény, 4. §) asks a site to show: who runs it, how to reach them, the
// register number and tax number, and the host. socialstream.hu is run by Hütter Olivér EV, a Hungarian sole trader
// (the owner's decision 11, 2026-12-10); the [bracketed] parts are the owner's, as in the notice.
export const IMPRESSUM = {
  title: 'Impresszum',
  rows: [
    ['A weboldal üzemeltetője', 'Hütter Olivér egyéni vállalkozó'],
    ['Székhely', '[cím]'],
    ['Nyilvántartási szám', '[az egyéni vállalkozók nyilvántartásában]'],
    ['Adószám', '[szám]'],
    ['E-mail', H('<a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a>')],
    ['Telefon', '[telefonszám, vagy ez a sor törlendő]'],
    ['Tárhelyszolgáltató', '[a tárhelyszolgáltató neve, címe és e-mail-címe]'],
  ],
  after: [H('Az adatkezelésünkről az <a href="/adatkezelesi-tajekoztato/">adatkezelési tájékoztató</a> szól.')],
};

// The English and Spanish legal pages (since 2026-12-10, the audit's gate: privacy, cookies and the company's details in
// every language, linked in every footer). They are TEMPLATES: the operator and the frame are the owner's decisions
// (decision 11: socialstream.hu, so its English pages too, is run by Hütter Olivér EV; socialstream.es by Hologram
// Advertising OÜ), the texts come from the owner and the lawyers (brain/audit-2026-12/lawyer-brief.md). Until then each
// says what is missing in [brackets], and the live build stops.
export const LEGAL_TEXT = {
  en: {
    privacy: { intro: [H('The controller of your personal data on socialstream.hu\'s English pages is [Hütter Olivér, a sole trader registered in Hungary, or Hologram Advertising OÜ: to confirm, decision 11] (seat: [address]; registration number: [number]; tax number: [number]). Email: <a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a>.'),
      '[The English privacy notice, as approved by the lawyer.]',
      H('Until it is ready, the <a href="/adatkezelesi-tajekoztato/">Hungarian privacy notice</a> applies.')] },
    cookies: { intro: [H('You can change your choice at any time with the <a href="#cookie-settings">Cookie settings</a> link at the bottom of every page.'),
      '[The English cookie notice, as approved by the lawyer.]'] },
    legal: { rows: [['Operator of the website', '[Hütter Olivér, sole trader (Hungary), or Hologram Advertising OÜ: to confirm, decision 11]'], ['Seat', '[address]'], ['Registration number', '[number]'], ['Tax number', '[number]'],
      ['Email', H('<a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a>')], ['Phone', '[number, or remove this line]'], ['Hosting provider', '[name, address and email]']] },
  },
  es: {
    privacy: { intro: [H('El responsable del tratamiento de sus datos personales en socialstream.es es Hologram Advertising OÜ, sociedad de responsabilidad limitada de Estonia (domicilio: [dirección]; código de registro: [número]; NIF-IVA: [número]). Correo electrónico: <a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a>.'),
      '[La política de privacidad en español, aprobada por el abogado.]'] },
    cookies: { intro: ['[La política de cookies en español, aprobada por el abogado.]'] },
    legal: { rows: [['Titular del sitio web', 'Hologram Advertising OÜ (Estonia)'], ['Domicilio', '[dirección]'], ['Registro', '[código de registro en el Registro Mercantil de Estonia]'], ['NIF-IVA', '[número]'],
      ['Correo electrónico', H('<a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a>')], ['Teléfono', '[número, o eliminar esta línea]'], ['Alojamiento', '[nombre, dirección y correo del proveedor]']] },
  },
};

// what is still the owner's to fill in: every [bracketed] part of every legal page
export const privacyTodo = () => [...new Set(JSON.stringify([PRIVACY, IMPRESSUM, LEGAL_TEXT]).match(/\[[^\]]+\]/g) || [])];

const block = s => `${s.h ? `  <h2>${esc(s.h)}</h2>\n` : ''}${(s.p || []).map(x => `  <p>${x}</p>`).join('\n')}${s.list ? `\n  <ul>${s.list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${s.table ? `
  <div class="t"><table><thead><tr>${s.table.head.map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>
${s.table.rows.map(r => `    <tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('\n')}
  </tbody></table></div>` : ''}${(s.after || []).map(x => `\n  <p>${x}</p>`).join('')}`;

// a legal page: the site's night blue in a plain reading layout, the logo home, the cookie banner like every page
const LEGAL_CSS = `<style>
  :root { color-scheme: dark; --fg: #eef1f8; --fg2: #b9c1d6; --line: rgba(255, 255, 255, 0.12); }
  html { -webkit-text-size-adjust: 100%; }
  body { margin: 0; color: var(--fg); font: 16px/1.65 system-ui, -apple-system, "Segoe UI", sans-serif; background: #05070f; }
  main { box-sizing: border-box; max-width: 54rem; margin: 0 auto; padding: 32px 20px 80px; }
  header { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-bottom: 28px; }
  header img { width: 172px; height: auto; }
  header a { color: var(--fg2); font-size: 14px; }
  h1 { margin: 8px 0 6px; font-size: clamp(1.9rem, 5vw, 2.6rem); line-height: 1.15; letter-spacing: -0.02em; }
  h2 { margin: 40px 0 10px; font-size: 1.25rem; line-height: 1.3; }
  p, li { color: var(--fg2); }
  strong, code { color: var(--fg); }
  a { color: #d9d6ff; text-underline-offset: 2px; }
  ul { padding-left: 1.2em; display: grid; gap: 8px; }
  .draft { margin: 0 0 18px; padding: 12px 16px; border-radius: 12px; background: rgba(255, 82, 114, 0.16); color: #ffd6de; font-weight: 600; }
  .eff { margin: 0; font-size: 14px; }
  .t { overflow-x: auto; margin: 14px 0; border: 1px solid var(--line); border-radius: 12px; }
  table { border-collapse: collapse; width: 100%; min-width: 640px; font-size: 14.5px; line-height: 1.5; }
  th, td { padding: 10px 12px; text-align: left; vertical-align: top; border-top: 1px solid var(--line); }
  thead th { border-top: 0; color: var(--fg); background: rgba(255, 255, 255, 0.04); }
  td { color: var(--fg2); }
  footer { margin-top: 56px; padding-top: 18px; border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; gap: 8px 22px; font-size: 14px; }
  a:focus-visible { outline: 2px solid #d9d6ff; outline-offset: 3px; }
  table.kv { min-width: 0; }
  .kv th { width: 34%; color: var(--fg); font-weight: 600; border-top: 1px solid var(--line); }
  .kv tr:first-child th, .kv tr:first-child td { border-top: 0; }
</style>`;
// the frame of each site's legal pages: language, address, the words around the text, the footer's links
export const LEGAL = {
  hu: { lang: 'hu', origin: 'https://socialstream.hu', home: '/', back: 'Vissza a főoldalra', logo: 'SocialStream főoldal', banner: true, draft: PRIVACY.draft,
    pages: { privacy: ['Adatkezelési tájékoztató', '/adatkezelesi-tajekoztato/'], cookies: ['Süti-tájékoztató', '/suti-tajekoztato/'], legal: ['Impresszum', '/impresszum/'] }, settings: 'Süti-beállítások' },
  en: { lang: 'en', origin: 'https://socialstream.hu', home: '/en/', back: 'Back to the home page', logo: 'SocialStream home', banner: true,
    draft: 'DRAFT. A lawyer must check it before it goes live. The parts in [square brackets] are still to be filled in.',
    pages: { privacy: ['Privacy notice', '/en/privacy/'], cookies: ['Cookie notice', '/en/cookies/'], legal: ['Legal notice', '/en/legal-notice/'] }, settings: 'Cookie settings' },
  // socialstream.es has no cookie banner yet (no tracking there before its own pages are approved)
  es: { lang: 'es', origin: 'https://socialstream.es', home: '/', back: 'Volver a la página principal', logo: 'Página principal de SocialStream', banner: false,
    draft: 'BORRADOR. Debe revisarlo un abogado antes de publicarse. Las partes entre [corchetes] están pendientes.',
    pages: { privacy: ['Política de privacidad', '/privacidad/'], cookies: ['Política de cookies', '/politica-de-cookies/'], legal: ['Aviso legal', '/aviso-legal/'] }, settings: null },
};
const DESC = {
  hu: { privacy: 'Hogyan kezeli a SocialStream a weboldalán megadott adatokat, és milyen sütiket használ.', cookies: 'Milyen sütiket és helyi tárolót használ a socialstream.hu, és hogyan változtathatod meg a döntésed.', legal: 'A socialstream.hu üzemeltetője, elérhetősége, nyilvántartási adatai és tárhelyszolgáltatója.' },
  en: { privacy: 'How SocialStream handles the personal data given on socialstream.hu.', cookies: 'The cookies socialstream.hu uses, and how to change your choice.', legal: 'Who runs socialstream.hu, how to reach them, and the host.' },
  es: { privacy: 'Cómo trata SocialStream los datos personales en socialstream.es.', cookies: 'Las cookies de socialstream.es.', legal: 'Quién es el titular de socialstream.es y cómo contactar.' },
};

function legalPage(site, { title, desc, path, main, draft }) {
  const S = LEGAL[site], links = Object.values(S.pages).map(([t, href]) => `<a href="${href}">${t}</a>`).join('');
  return `<!doctype html>
<html lang="${S.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} · SocialStream</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${S.origin}${path}">
<meta name="theme-color" content="#05070f">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${LEGAL_CSS}
${S.banner ? headExtra(S.lang, { first: false }) : ''}
</head>
<body>
<main>
  <header><a href="${S.home}" aria-label="${S.logo}"><img src="/assets/socialstream-logo-horizontal-small-dark.svg" alt="SocialStream" width="172" height="30"></a><a href="${S.home}">${S.back}</a></header>
${draft ? `  <p class="draft">${esc(S.draft)}</p>\n` : ''}  <h1>${title}</h1>
${main}
  <footer><a href="${S.home}">SocialStream</a>${links}${S.settings ? `<a href="#cookie-settings">${S.settings}</a>` : ''}<a href="mailto:hello@socialstream.hu">hello@socialstream.hu</a><span>© 2026 SocialStream</span></footer>
</main>
</body>
</html>
`;
}

const rowsTable = rows => `  <div class="t"><table class="kv"><tbody>\n${rows.map(([k, v]) => `    <tr><th scope="row">${esc(k)}</th><td>${v}</td></tr>`).join('\n')}\n  </tbody></table></div>`;
const paras = list => list.map(x => `  <p>${x}</p>`).join('\n');
// the Hungarian cookie notice is the notice's own cookie section, so the two never say different things
const huCookies = () => { const c = PRIVACY.sections.find(x => /Sütik/.test(x.h || '')); return block({ ...c, h: '' }) + `\n  <p>A teljes adatkezelési tájékoztató: <a href="/adatkezelesi-tajekoztato/">Adatkezelési tájékoztató</a>.</p>`; };

// every legal page of one site's language: [{ file, html }] (tools/site.mjs writes them; a draft while anything is open)
export function legalPages(site, { draft = privacyTodo().length > 0 } = {}) {
  const S = LEGAL[site], page = (k, main) => ({ file: S.pages[k][1].replace(/^\//, '') + 'index.html', html: legalPage(site, { title: S.pages[k][0], desc: DESC[site][k], path: S.pages[k][1], main, draft }) });
  if (site === 'hu') return [
    page('privacy', `  <p class="eff">${esc(PRIVACY.effective)}</p>\n${PRIVACY.sections.map(block).join('\n')}`),
    page('cookies', huCookies()),
    page('legal', `${rowsTable(IMPRESSUM.rows)}${IMPRESSUM.after.map(x => `\n  <p>${x}</p>`).join('')}`),
  ];
  const T = LEGAL_TEXT[site];
  return [page('privacy', paras(T.privacy.intro)), page('cookies', paras(T.cookies.intro)), page('legal', rowsTable(T.legal.rows))];
}

// the footer's legal line on every page of a site (site/templates.mjs): the three legal pages, and the banner's settings
// where the site has the banner
export const footerLegal = l => { const S = LEGAL[l] || LEGAL.en; return `<p class="ss-legal">${Object.values(S.pages).map(([t, href]) => `<a href="${href}">${t}</a>`).join('')}${S.settings ? `<a href="#cookie-settings">${S.settings}</a>` : ''}</p>`; };
// the line under the English and Spanish audit form (parts.mjs form(); the Hungarian first steps carry their own): new
// words, for the owner and the lawyer to confirm (COPY.md)
export const formNote = l => ({
  en: 'We use these details only to reply to you. More in our <a href="/en/privacy/">privacy notice</a>.',
  es: 'Solo usamos estos datos para responderte. Más información en nuestra <a href="/privacidad/">política de privacidad</a>.',
})[l] || '';
