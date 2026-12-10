// The blog (socialstream.hu/blog/, since 2026-12-10): the December audit's plan (brain/audit-2026-12/report/04, H5 and
// M7): one Hungarian blog, a hub and four category pages, the marketing team's posts (brain/marketing/team/blogs/,
// copied into blog/ so the build stands on its own), Article data with a named author and dates.
// - DRAFTS: every page here is built only with SS_DRAFTS=1 (dist/site-drafts) until the owner approves the posts; then
//   `draft` goes from the pages below, and a post goes live when it has its date (DATES).
// - Hungarian only: these pages have no English or Spanish twin (site/pages.mjs lets a page with `only` skip them).
// - Held: the two measurement how-tos wait until the site's own analytics is live (the marketing session, 2026-12-10).
// The words of the hub and the categories are new (COPY.md); the posts are the marketing team's, word for word.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc } from '../parts.mjs';

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'blog');
const hu = s => ({ hu: s });

// the four categories (report 04 M7: their addresses and which drafts belong where)
export const CATS = [
  { id: 'ugynokseg-valasztas', name: 'Ügynökségválasztás', lead: 'Mit kérdezz, mit kérj és mit ellenőrizz, mielőtt ügynökséggel szerződsz.' },
  { id: 'meres-es-nyomkovetes', name: 'Mérés és nyomkövetés', lead: 'Hogyan látod, mi történik a hirdetés és a bejegyzés után.' },
  { id: 'hirdetes-es-eredmenyek', name: 'Hirdetés és eredmények', lead: 'Mikor érdemes hirdetésre költeni, és mit jelentenek a számok.' },
  { id: 'video-es-interest-media', name: 'Videó és interest media', lead: 'Videó, közösségi média és interest media a gyakorlatban.' },
];

// the posts: the draft's file, its address, its category; `held` keeps it off even the drafts' list
export const POSTS = [
  { file: 'C013-1', slug: 'kozossegi-media-ugynokseg-budapest-7-kerdes', cat: 'ugynokseg-valasztas' },
  { file: 'C003-2', slug: 'marketingugynokseg-eredmenyek-ellenorzese', cat: 'ugynokseg-valasztas' },
  { file: 'C063-1', slug: 'hirdeteskezeles-elott-4-ellenorzes', cat: 'ugynokseg-valasztas' },
  { file: 'C059-1', slug: 'google-tag-es-meta-pixel-telepitese', cat: 'meres-es-nyomkovetes', held: 'until analytics is live on the site' },
  { file: 'C065-1', slug: 'konverziomeres-a-hirdetesi-fiokban', cat: 'meres-es-nyomkovetes', held: 'until analytics is live on the site' },
  { file: 'C066-1', slug: 'mikor-erdemes-hirdetesre-kolteni', cat: 'hirdetes-es-eredmenyek' },
  { file: 'R2-BL2', slug: 'performance-max-webshop', cat: 'hirdetes-es-eredmenyek' },
  { file: 'C061-1', slug: 'b2b-meta-kampany-csarnokepito', cat: 'hirdetes-es-eredmenyek' },
  { file: 'R2-BL1', slug: 'interest-media-vagy-kozossegimedia-kezeles', cat: 'video-es-interest-media' },
  { file: 'C062-1', slug: 'video-kozossegi-media-vagy-hirdetes', cat: 'video-es-interest-media' },
];

// each post's publishing date (YYYY-MM-DD) once the owner approves it: the plan is a post every Thursday from
// 2026-12-17 (report 04 M7); the order is the marketing session's and the owner's to set
export const DATES = {};
// the named author (report 04 H5): the founder, as the About page names him (its #person-1); the owner's to confirm
export const AUTHOR = 'Olivér';

// ---- the drafts' Markdown, as the posts use it: headings, paragraphs, lists, bold and links ----
// links to socialstream.hu become the site's own addresses
const local = u => u.replace(/^https:\/\/socialstream\.hu(?=\/)/, '');
const inline = s => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `<a href="${local(u)}">${t}</a>`);
export function markdown(md) {
  const out = [], lines = md.replace(/\r/g, '').split('\n');
  let para = [], list = null;
  const flush = () => { if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`); para = []; if (list) { out.push(`<${list.tag}>${list.items.map(x => `<li>${inline(x)}</li>`).join('')}</${list.tag}>`); list = null; } };
  for (const line of lines) {
    const t = line.trim(), h = /^(#{1,4})\s+(.*)$/.exec(t), ul = /^[-*]\s+(.*)$/.exec(t), ol = /^\d+\.\s+(.*)$/.exec(t);
    if (!t || t === '---') { flush(); continue; }
    if (h) { flush(); if (h[1].length > 1) out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); continue; }
    if (ul || ol) {
      const tag = ul ? 'ul' : 'ol';
      if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; }
      if (list && list.tag !== tag) flush();
      if (!list) list = { tag, items: [] };
      list.items.push((ul || ol)[1]);
      continue;
    }
    if (list) flush();
    para.push(t);
  }
  flush();
  return out.join('\n');
}

// a post as the page needs it: its title (the draft's first heading), its first paragraph as the description, its body
function read(p) {
  const md = fs.readFileSync(path.join(DIR, p.file + '.md'), 'utf8');
  const title = (/^#\s+(.+)$/m.exec(md) || [, p.slug])[1].trim();
  const first = md.split('\n').map(x => x.trim()).find(x => x && !x.startsWith('#')) || '';
  const desc = first.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  const words = md.replace(/[#*>\-[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return { ...p, title, desc: desc.length > 160 ? desc.slice(0, desc.lastIndexOf(' ', 157)) + '…' : desc, html: markdown(md), words };
}

// the pages for site/pages.mjs: the hub, the categories, the posts (drafts, Hungarian only)
export function blogPages() {
  const posts = POSTS.filter(p => !p.held).map(read);
  const hub = {
    id: 'blog', type: 'blog', only: 'hu', draft: true, path: hu('/blog/'),
    title: hu('Blog: videó, hirdetés és mérés a gyakorlatban · SocialStream'),
    desc: hu('Gyakorlati cikkek arról, hogyan válassz ügynökséget, mit mérj, mikor érdemes hirdetésre költeni, és mire jó a videó.'),
    crumb: hu('Blog'), nav: hu('Blog'), h1k: hu('Blog'), h1t: hu('Videó, hirdetés és mérés, <em>a gyakorlatban</em>.'),
    lead: hu('Rövid, gyakorlati cikkek a munkánkból: mit kérdezz egy ügynökségtől, mit mérj, és mikor érdemes hirdetésre költeni.'),
  };
  // a category goes up once it has a post (the measurement posts wait for analytics)
  const cats = CATS.filter(c => posts.some(p => p.cat === c.id)).map(c => ({
    id: 'blog-' + c.id, type: 'blogcat', only: 'hu', draft: true, parent: 'blog', path: hu(`/blog/${c.id}/`),
    title: hu(`${c.name} · SocialStream blog`), desc: hu(c.lead + ' Gyakorlati cikkek a SocialStream blogján.'),
    crumb: hu(c.name), h1k: hu('Blog'), h1t: hu(esc(c.name)), lead: hu(c.lead), cat: c.id,
  }));
  const pages = posts.map(p => ({
    id: 'post-' + p.slug, type: 'post', only: 'hu', draft: true, parent: 'blog-' + p.cat, path: hu(`/blog/${p.slug}/`),
    title: hu(`${p.title.length > 54 ? p.title.slice(0, p.title.lastIndexOf(' ', 52)) + '…' : p.title} · SocialStream`), desc: hu(p.desc),
    crumb: hu(p.title), h1t: hu(esc(p.title)), post: { ...p, date: DATES[p.slug] || null, author: AUTHOR, catName: CATS.find(c => c.id === p.cat).name },
  }));
  return [hub, ...cats, ...pages];
}
