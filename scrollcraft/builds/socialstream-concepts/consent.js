/* The cookie banner of socialstream.hu (since 2026-12-10): Pulse CRM's own banner (pulse-crm, server/widget/
   consent-banner.js, main of 2026-12-09), copied because Pulse serves this site's files as they are and puts its banner
   only on its own pages. Four changes: the config comes from window.SS_CONSENT (site/first.mjs writes it into the
   head), the colours are the site's night blue, there is no extra "Cookie settings" line after the footer, because
   the footer has its own link to #cookie-settings, and saving a choice clears the cookies of every kind it refuses
   (Pulse's clears only the kinds the page had allowed until then).
   - The choice is kept for six months in a first-party cookie, pulse_consent: URL-encoded JSON
     {"v":1,"necessary":true,"statistics":false,"marketing":false,"at":"<ISO time>","loc":"<sub-account id>"}, the same
     cookie and sub-account as Pulse's pages on this domain (the booking page), so Pulse's server reads the same choice
     (services/visits.js) once the sub-account's own banner is switched on.
   - window.pulseConsent is that object (statistics and marketing false, `at` null, until the visitor chooses), and a
     pulse:consent event on window says when the choice changes.
   - Code waits in <template data-pulse-consent="statistics|marketing"> until its category is allowed, then runs in page
     order. Google tags also get the choice as Consent Mode signals.
   - "Accept all", "Reject all" and "Settings" are equally easy. Any link to #cookie-settings and
     window.PulseConsent.open() bring the banner back. Inside a frame the page around it asks, so no banner shows. */
(function (C) {
  'use strict';
  var W = window, D = document;
  if (W.PulseConsent || !C || !C.t || !C.cats) return;
  var T = C.t, KINDS = C.cats;

  function make(c, at) {
    return {
      v: 1, necessary: true, statistics: KINDS.indexOf('statistics') >= 0 && c.statistics === true,
      marketing: KINDS.indexOf('marketing') >= 0 && c.marketing === true, at: at, loc: C.loc,
    };
  }
  // A choice made for this sub-account, after it last changed what the banner asks.
  function read() {
    var m = D.cookie.match(/(?:^|;\s*)pulse_consent=([^;]*)/), c;
    if (!m) return null;
    try { c = JSON.parse(decodeURIComponent(m[1])); } catch (e) { return null; }
    return c && c.v === 1 && c.loc === C.loc && typeof c.at === 'string' && c.at >= C.rev ? make(c, c.at) : null;
  }
  var chosen = read();
  W.pulseConsent = chosen || make({}, null);

  // Google tags (gtag.js, Tag Manager) read the choice as Consent Mode signals: denied until the visitor allows.
  W.dataLayer = W.dataLayer || [];
  function gtag() { W.dataLayer.push(arguments); }
  function signals(c) {
    var m = c.marketing ? 'granted' : 'denied';
    return { analytics_storage: c.statistics ? 'granted' : 'denied', ad_storage: m, ad_user_data: m, ad_personalization: m };
  }
  var start = signals(make({}, null));
  start.wait_for_update = 500;
  gtag('consent', 'default', start);
  if (chosen) gtag('consent', 'update', signals(chosen));

  // Cookies that common tools leave behind, removed when the visitor takes their category back.
  var LEFT = { statistics: /^(_ga|_gid|_gat|_hj|_clck|_clsk|ss_step)/, marketing: /^(_fbp|_fbc|_gcl_|_uet|_ttp)/ };
  function clear(kinds) {
    D.cookie.split(/;\s*/).forEach(function (pair) {
      var name = pair.split('=')[0], parts = location.hostname.split('.');
      if (!kinds.some(function (k) { return LEFT[k].test(name); })) return;
      // A cookie goes only when removed for the domain it was set for: this host and each domain above it.
      for (var i = 0; i < parts.length - 1; i += 1) D.cookie = name + '=; Path=/; Max-Age=0; Domain=' + parts.slice(i).join('.');
      D.cookie = name + '=; Path=/; Max-Age=0';
    });
  }

  function save(choice) {
    var before = W.pulseConsent, c = make(choice || {}, new Date().toISOString());
    D.cookie = 'pulse_consent=' + encodeURIComponent(JSON.stringify(c)) + '; Path=/; Max-Age=' + C.days * 86400 + '; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    W.pulseConsent = c;
    gtag('consent', 'update', signals(c));
    W.dispatchEvent(new CustomEvent('pulse:consent', { detail: c }));
    var taken = KINDS.filter(function (k) { return before[k] && !c[k]; });
    // Every kind now refused (or no longer asked) loses its cookies, even one this page never ran: a choice from before
    // consentRev, one that ran out, or a switched-off pixel can leave _ga or _fbp behind (this site's change from Pulse's banner, 2026-12-10). Scripts already
    // running can't be stopped, so when one was, the page loads again without them.
    clear(Object.keys(LEFT).filter(function (k) { return !c[k]; }));
    if (taken.length) location.reload(); else run();
    return c;
  }

  // ---- held code ----------------------------------------------------------------------------------------------------
  var queue = [], waiting = false;
  function run() {
    D.querySelectorAll('template[data-pulse-consent]').forEach(function (t) {
      if (W.pulseConsent[t.getAttribute('data-pulse-consent')] !== true) return;
      var part = D.importNode(t.content, true);
      part.querySelectorAll('script').forEach(function (s) {
        var mark = D.createTextNode('');
        s.parentNode.replaceChild(mark, s);
        queue.push([mark, s]);
      });
      t.parentNode.replaceChild(part, t);
    });
    next();
  }
  // Scripts run one at a time, in page order. One loaded from an address is waited for, as plain HTML would.
  function next() {
    while (!waiting && queue.length) {
      var item = queue.shift(), old = item[1], s = D.createElement('script');
      if (!item[0].parentNode) continue;
      for (var i = 0; i < old.attributes.length; i += 1) s.setAttribute(old.attributes[i].name, old.attributes[i].value);
      s.text = old.text;
      if (old.hasAttribute('src') && !old.hasAttribute('async') && !old.hasAttribute('defer') && old.getAttribute('type') !== 'module') {
        waiting = true;
        s.async = false;
        s.onload = s.onerror = function () { waiting = false; next(); };
      }
      item[0].parentNode.replaceChild(s, item[0]);
    }
  }

  // ---- the banner (the site's night blue; Pulse's own is white) -------------------------------------------------------
  var CSS = ':host{all:initial}.pc{position:fixed;z-index:2147483001;left:16px;right:16px;bottom:16px;box-sizing:border-box;max-width:720px;'
    + 'max-height:calc(100% - 32px);overflow:auto;margin:0 auto;padding:20px 22px;background:#0b1024;color:#eef1f8;border:1px solid rgba(255,255,255,.16);border-radius:18px;'
    + 'box-shadow:0 24px 60px -20px rgba(0,0,0,.7),0 0 0 1px rgba(106,77,255,.18);font:15px/1.5 var(--font,"Inter",system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif);-webkit-font-smoothing:antialiased}'
    + '.pc[hidden],.cats[hidden]{display:none}.pc *{box-sizing:border-box}.t{margin:0 0 6px;font-size:17px;font-weight:700;line-height:1.3}.b{margin:0 0 16px;color:#b9c1d6}'
    + 'a{color:#d9d6ff;text-decoration:underline;text-underline-offset:2px}.cats{display:grid;gap:10px;margin:0 0 16px}'
    + '.cat{display:grid;grid-template-columns:1fr auto;gap:2px 12px;align-items:center;padding:12px 14px;border:1px solid rgba(255,255,255,.12);border-radius:12px}'
    + '.cl{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;cursor:pointer}.cl small{font-size:12.5px;color:#8a94ad}.cd{grid-column:1/-1;margin:0;font-size:13.5px;color:#b9c1d6}'
    + 'input{-webkit-appearance:none;appearance:none;position:relative;flex:none;width:44px;height:26px;margin:0;border-radius:13px;background:#3a4157;cursor:pointer;transition:background .15s}'
    + 'input::before{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}'
    + 'input:checked{background:var(--brand,#6a4dff)}input:checked::before{transform:translateX(18px)}input:disabled{cursor:default;opacity:.6}'
    + '.btns{display:flex;flex-wrap:wrap;gap:10px}.btns button{flex:1 1 150px;min-height:46px;margin:0;padding:10px 16px;border:0;border-radius:999px;'
    + 'background:var(--brand,#6a4dff);color:#fff;font:inherit;font-weight:700;cursor:pointer}.btns button:hover{filter:brightness(1.1)}'
    + 'button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #d9d6ff;outline-offset:2px}'
    + '@media (max-width:560px){.pc{left:0;right:0;bottom:0;max-height:85%;padding:18px 16px calc(16px + env(safe-area-inset-bottom));border-width:1px 0 0;border-radius:18px 18px 0 0}.btns button{flex-basis:100%}}'
    + '@media (prefers-reduced-motion:no-preference){.pc{animation:in .25s ease-out}@keyframes in{from{opacity:0;transform:translateY(12px)}}}';

  // Elements with string attributes and text only: no text is ever read as HTML.
  function el(tag, attrs, kids) {
    var n = D.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (k === 'text') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (k) { if (k) n.appendChild(k); });
    return n;
  }
  // A constructed stylesheet also works where the page's security policy forbids inline <style>.
  function shadow(host, css) {
    var root = host.attachShadow({ mode: 'open' });
    try {
      var sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
      root.adoptedStyleSheets = [sheet];
    } catch (e) {
      root.appendChild(el('style', { text: css }));
    }
    return root;
  }

  var box, cats, more, toggles = {}, back = null;
  function row(k, fixed) {
    var input = el('input', { type: 'checkbox', id: 'c-' + k, role: 'switch' });
    if (fixed) { input.checked = true; input.disabled = true; } else toggles[k] = input;
    return el('div', { class: 'cat' }, [el('label', { for: 'c-' + k, class: 'cl' }, [el('strong', { text: T[k][0] }), fixed ? el('small', { text: T.always }) : null]),
      input, el('p', { class: 'cd', text: T[k][1] })]);
  }
  function show(settings) {
    box.hidden = false;
    cats.hidden = !settings;
    more.textContent = settings ? T.save : T.more;
    more.setAttribute('data-a', settings ? 'save' : 'more');
    KINDS.forEach(function (k) { toggles[k].checked = W.pulseConsent[k]; });
  }
  function open(from) {
    if (!box) return;
    back = from || D.activeElement;
    show(true);
    (toggles[KINDS[0]] || more).focus();
  }
  function act(a) {
    if (a === 'more') { show(true); (toggles[KINDS[0]] || more).focus(); return; }
    var c = {};
    KINDS.forEach(function (k) { c[k] = a === 'accept' || (a === 'save' && toggles[k].checked); });
    box.hidden = true;
    if (back && back.focus) back.focus();
    back = null;
    save(c);
  }

  function build() {
    if (W.self !== W.top || !D.body || !D.body.attachShadow) return;
    var host = el('pulse-consent'), root = shadow(host, CSS);
    var text = el('p', { class: 'b', id: 'b', text: T.body + ' ' });
    if (C.privacy) text.appendChild(el('a', { href: C.privacy, text: T.privacy }));
    cats = el('div', { class: 'cats', hidden: '' }, [row('necessary', true)].concat(KINDS.map(function (k) { return row(k); })));
    more = el('button', { type: 'button', 'data-a': 'more', text: T.more });
    box = el('div', { class: 'pc', role: 'region', 'aria-labelledby': 't', 'aria-describedby': 'b', hidden: '' }, [
      el('p', { class: 't', id: 't', text: T.title }), text, cats,
      el('div', { class: 'btns' }, [el('button', { type: 'button', 'data-a': 'accept', text: T.accept }), el('button', { type: 'button', 'data-a': 'reject', text: T.reject }), more]),
    ]);
    root.appendChild(box);
    root.addEventListener('click', function (e) { var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (a) act(a); });
    // Escape closes the banner only once there is a choice to keep.
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && W.pulseConsent.at) { box.hidden = true; if (back && back.focus) back.focus(); back = null; } });
    // First in the page for screen readers and the keyboard, though it shows at the bottom.
    D.body.insertBefore(host, D.body.firstChild);

    D.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="#cookie-settings"],[data-pulse-consent-open]');
      if (a) { e.preventDefault(); open(a); }
    });

    if (!chosen) show(false);
    if (location.hash === '#cookie-settings') open();
  }

  // isOpen: whether the banner is on screen (first.js waits with its pop-up until it is not)
  W.PulseConsent = { open: function () { open(); }, save: save, isOpen: function () { return !!box && !box.hidden; } };
  // Once the page is parsed: whichever comes first of DOMContentLoaded and load, at once if the page is already loaded.
  var started = false;
  function ready() { if (started) return; started = true; build(); run(); }
  if (D.readyState === 'complete') ready();
  else { D.addEventListener('DOMContentLoaded', ready); W.addEventListener('load', ready); }
}(window.SS_CONSENT));
