// Each page's own head lines, after its title and description (parts.mjs head()): the canonical address, the
// language alternates (hu, en, es where the page has it, and x-default on Hungarian), the share tags and the
// structured data. Every word goes through site/es.mjs's word(), so a Spanish page says it in Spanish.
// Structured data only says what the page shows (the doc's AEO point 4): no star ratings, no address, no profile
// links (sameAs) and no credential until the founder sends them. Since 2026-12-10 (the December audit, report 02 H3 and
// 06 H1, and the owner's decisions of that day): the organisation's who-and-where description in each language (the
// copy pack's 01-who-and-where.md), its other names, the places it works from and serves (Budapest and Tenerife,
// Hungary and Tenerife: decision 18; no address while decision 12 is open) and the languages it answers in.
import { C } from '../content.mjs';
import { esc, pair, LANGS } from '../parts.mjs';
import { ORIGIN, ORIGINS, PAGES, CLIENTS, byId, url, W } from './pages.mjs';
import { word } from './es.mjs';
import { filmUrl } from './films.mjs';

// the share image, each language its own since 2026-11-28 (tools/og.mjs): the logo and the claim as its home page says it
export const OG = { hu: 'assets/og-image.jpg', en: 'assets/og-image-en.jpg', es: 'assets/og-image-es.jpg' };
const OG_ALT = {
  hu: 'A SocialStream logója és a mondat: A social media meghalt. Az érdeklődés vette át a helyét.',
  en: 'The SocialStream logo and its line: Social media is dead. Interest has taken its place.',
  es: 'El logotipo de SocialStream y su frase: Las redes sociales han muerto. El interés ha ocupado su lugar.',
};
const LOCALE = { hu: 'hu_HU', en: 'en_GB', es: 'es_ES' };
const plain = s => String(s).replace(/<[^>]+>/g, '');
// the claim as a sentence in the page's language (the Spanish from its two English lines, each looked up)
const claim = l => plain((l === 'hu' ? C.claim.hu : l === 'en' ? C.claim.en : C.claim.en.map(x => word({ en: x }, l))).join(' '));
// one organisation (its home is socialstream.hu), and one website per domain: socialstream.hu in Hungarian and English,
// socialstream.es in Spanish (since 2026-11-26)
const ORG = ORIGIN + '/#org', SITE = l => ORIGINS[l] + '/#website';
// the organisation in one sentence per language (brain/copy-pack/01-who-and-where.md, "Organization description")
const ORG_DESC = {
  hu: 'A SocialStream 2022 óta működő interest media ügynökség Budapesten és Tenerifén. Videót gyártunk, social jelenlétet építünk, hirdetést futtatunk, weboldalt és automatizációt készítünk, és növekedési stratégiát adunk. Egy csapat, a videótól a mérésig.',
  en: 'SocialStream is an interest media agency founded in 2022, working from Budapest and Tenerife. We make video, build social media presence, run paid ads, build websites and landing pages, set up automation and email, and plan growth strategy. One team, from the video to the measurement.',
  es: 'SocialStream es una agencia de interest media fundada en 2022 que trabaja desde Tenerife y Budapest. Hacemos vídeo, gestionamos redes sociales y anuncios de pago, creamos webs y landing pages, montamos automatización y email, y diseñamos la estrategia de crecimiento. Un solo equipo, del vídeo a la medición.',
};
// where it works from (the city, no address: decision 12 is open) and the markets it serves (decision 18: Hungary and
// Tenerife now; mainland Spain and the rest of Europe later)
const TENERIFE = { '@type': 'Place', name: 'Tenerife', containedInPlace: { '@type': 'AdministrativeArea', name: 'Canary Islands', containedInPlace: { '@type': 'Country', name: 'Spain' } } };
const WHERE = { location: [{ '@type': 'Place', name: 'Budapest', containedInPlace: { '@type': 'Country', name: 'Hungary' } }, TENERIFE],
  areaServed: [{ '@type': 'Country', name: 'Hungary' }, TENERIFE] };
// the film on the home page (the sizzle, 59.4 s, tools/hero.sh): what a search engine may show. Hungarian and English
// live since 2026-11-16; the Spanish cut since v18 (the Spanish page played the English one until then)
const FILM = { date: { hu: '2026-11-16', en: '2026-11-16', es: '2026-11-18' }, duration: 'PT59.4S' };
// the languages a page exists in, in this order
const langs = pg => LANGS.filter(x => pg.path[x]);

// the page's breadcrumb, from the home page down to itself
export const trail = pg => { const t = []; for (let x = pg; x; x = x.parent && byId(x.parent)) t.unshift(x); return pg.id === 'home' ? t : [byId('home'), ...t]; };

function graph(pg, l) {
  const u = url(pg, l), home = byId('home');
  const org = { '@type': 'Organization', '@id': ORG, name: 'SocialStream', url: ORIGIN + '/', logo: { '@type': 'ImageObject', url: ORIGIN + '/icon-512.png', width: 512, height: 512 },
    alternateName: ['Social Stream', 'jointhestrm'],
    email: 'hello@socialstream.hu', description: ORG_DESC[l], slogan: claim(l), foundingDate: '2022', ...WHERE,
    // the founder as the same person the About page names (its #person-1), and what the agency does, its six services
    // as the site names them; the contact point is the address every page shows (2026-11-28, from the SEO/AEO check)
    founder: { '@type': 'Person', '@id': url(byId('about'), l) + '#person-1', name: 'Olivér', jobTitle: word(pair(C.team.people[0].role), l) },
    knowsAbout: PAGES.filter(x => x.type === 'service').map(x => plain(word(x.crumb, l))),
    contactPoint: { '@type': 'ContactPoint', email: 'hello@socialstream.hu', contactType: 'customer service', availableLanguage: ['Hungarian', 'English', 'Spanish'] } };
  const site = { '@type': 'WebSite', '@id': SITE(l), url: ORIGINS[l] + '/', name: 'SocialStream', inLanguage: langs(home).filter(x => ORIGINS[x] === ORIGINS[l]), publisher: { '@id': ORG } };
  // a case stays a WebPage (not an Article) until it has its story and a visible byline
  const type = { about: 'AboutPage', contact: 'ContactPage', faq: 'FAQPage', cases: 'CollectionPage', audiences: 'CollectionPage', blog: 'CollectionPage', blogcat: 'CollectionPage' }[pg.type] || 'WebPage';
  const page = { '@type': type, '@id': u + '#webpage', url: u, name: plain(word(pg.title, l)), description: word(pg.desc, l), inLanguage: l, isPartOf: { '@id': SITE(l) }, about: { '@id': ORG } };
  const nodes = [org, site, page];
  if (pg.id !== 'home') {
    page.breadcrumb = { '@id': u + '#breadcrumb' };
    nodes.push({ '@type': 'BreadcrumbList', '@id': u + '#breadcrumb', itemListElement: trail(pg).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(word(x.crumb || W.home, l)), item: url(x, l) })) });
  }
  if (pg.type === 'home') {
    // each language's own cut of the film, the wide one (site/films.mjs: on Pulse's Media Storage)
    page.video = { '@id': u + '#film' };
    nodes.push({ '@type': 'VideoObject', '@id': u + '#film', name: word(C.film.label, l), description: word(home.desc, l), inLanguage: l,
      thumbnailUrl: ORIGINS[l] + '/assets/hero-poster.jpg', uploadDate: FILM.date[l], duration: FILM.duration, contentUrl: filmUrl(l, 'w') });
  }
  if (pg.type === 'service') {
    const s = pg.s, k = word(pair(s.k), l);
    nodes.push({ '@type': 'Service', '@id': u + '#service', name: k, serviceType: k, description: `${word(pair(s.t), l)} ${word(pair(s.p), l)}`, provider: { '@id': ORG }, url: u });
    page.mainEntity = { '@id': u + '#service' };
  }
  if (pg.type === 'post') {
    // a blog post (site/blog.mjs): its author as the About page's person, its category, and its dates once it has them
    const p = pg.post;
    nodes.push({ '@type': 'BlogPosting', '@id': u + '#post', headline: p.title, description: p.desc, inLanguage: 'hu', articleSection: p.catName, wordCount: p.words,
      author: { '@type': 'Person', '@id': url(byId('about'), 'hu') + '#person-1', name: p.author }, publisher: { '@id': ORG }, mainEntityOfPage: { '@id': u + '#webpage' },
      ...(p.date ? { datePublished: p.date, dateModified: p.dateModified || p.date } : {}) });
    page.mainEntity = { '@id': u + '#post' };
  }
  if (pg.type === 'about') {
    // the team as the page shows them: first name, role, and who they work for
    const people = C.team.people.map((m, i) => ({ '@type': 'Person', '@id': `${u}#person-${i + 1}`, name: m.name, jobTitle: word(pair(m.role), l), worksFor: { '@id': ORG } }));
    nodes.push(...people);
    org.founder = { '@id': people[0]['@id'] };
    page.mainEntity = { '@id': ORG };
  }
  if (pg.type === 'explainer') {
    // the term and its definition, as the first screen says it (site/pages.mjs DEF, the founder's choice)
    nodes.push({ '@type': 'DefinedTerm', '@id': u + '#term', name: plain(word(pg.h1k, l)), description: plain(word(pg.lead, l)), url: u });
    page.about = page.mainEntity = { '@id': u + '#term' };
  }
  if (pg.type === 'hub' || pg.type === 'cases') {
    // the services, or the case studies, the page lists, each with its page (2026-11-28, as the fields' hub has it)
    page.mainEntity = { '@type': 'ItemList', itemListElement: PAGES.filter(x => x.type === (pg.type === 'hub' ? 'service' : 'case')).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(word(x.crumb, l)), url: url(x, l) })) };
  }
  if (pg.type === 'audiences') {
    // the fields the page lists, each with its page
    page.mainEntity = { '@type': 'ItemList', itemListElement: PAGES.filter(x => x.type === 'industry').map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(word(x.crumb, l)), url: url(x, l) })) };
  }
  if (pg.type === 'case' && pg.uses) {
    // the services the case took (each described on its own page) and, unless it stays unnamed, the client (2026-11-28)
    const c = pg.client && !pg.anon && CLIENTS[pg.client];
    page.mentions = [...pg.uses.map(id => ({ '@id': url(byId(id), l) + '#service' })),
      ...(c ? [{ '@type': 'Organization', name: plain(typeof c.name === 'string' ? c.name : word(c.name, l)), ...(pg.url ? { url: pg.url } : {}) }] : [])];
  }
  if (pg.type === 'industry') {
    // who the page is for, and the services it shows (each described on its own page)
    page.audience = { '@type': 'BusinessAudience', audienceType: plain(word(pg.crumb, l)) };
    page.mentions = pg.uses.map(id => ({ '@id': url(byId(id), l) + '#service' }));
  }
  if (pg.type === 'faq') {
    // every question on the page, as it is shown (an answer's links become plain words)
    page.mainEntity = pg.groups.flatMap(g => g.items).map(it => ({ '@type': 'Question', name: word(it.q, l), acceptedAnswer: { '@type': 'Answer', text: plain(word(it.a, l)) } }));
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function seo(pg, l) {
  const u = url(pg, l), ls = langs(pg);
  return [
    `<link rel="canonical" href="${u}">`,
    ...ls.map(x => `<link rel="alternate" hreflang="${x}" href="${url(pg, x)}">`),
    `<link rel="alternate" hreflang="x-default" href="${url(pg, 'hu')}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="SocialStream">',
    `<meta property="og:locale" content="${LOCALE[l]}">`,
    ...ls.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${LOCALE[x]}">`),
    `<meta property="og:url" content="${u}">`,
    `<meta property="og:title" content="${esc(plain(word(pg.title, l)))}">`,
    `<meta property="og:description" content="${esc(word(pg.desc, l))}">`,
    `<meta property="og:image" content="${ORIGINS[l]}/${OG[l]}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(OG_ALT[l])}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<script type="application/ld+json">${JSON.stringify(graph(pg, l)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
}
export { PAGES };
