/* The first steps on socialstream.hu's Hungarian pages (since 2026-12-10; site/first.mjs writes their markup and
   words, site/quiz.mjs the quiz's):
   - the 5-minute video audit: a link, an email and a consent box, sent to Pulse's "video" form;
   - the quiz with an instant score: 7 questions, 0 to 21 points, three bands, the three weakest answers' fixes (the
     asset's rule, the same as slots() in site/quiz.mjs), unlocked with an email and a consent box, sent to the band's
     own form (so each band gets its own reply); each band ends with its offer: the free guide, the video audit (the
     video form, moved under the result) or a booking;
   - the pop-up with the free guide, for any email address;
   - the newsletter: an unticked box on the quiz's gate and in the pop-up; only when ticked, the address goes to Pulse's
     "news" form too, whose consent record and tag mean "wants the newsletter";
   - the split: <html data-step> (picked in the head) is the half shown, data-step-arm the half the visitor counts for;
     the arm is kept in the ss_step cookie only while the visitor allows statistics;
   - the events: generate_lead and the quiz's steps for Google Analytics, Lead for the Meta pixel, each only while its
     kind is allowed (consent.js, window.pulseConsent), each with the arm, the half shown and how it was picked.
   Pulse serves this site, so the forms post to /api/public/forms/<id>/submit on the same address. Its spam check is an
   ALTCHA proof of work that the browser solves in the background (pulseAltchaPool below is Pulse's own solver, from
   pulse-crm's server/widget/altcha-solver.js). Pulse saves the contact and sends the reply; the ids are window.SS_FIRST.
   Storage: localStorage ss_pop keeps a closed pop-up closed for 14 days, and closed for good after a sign-up (on
   socialstream.hu only: socialstream.es has no pop-up and stores nothing); ss_first keeps the first visit's source,
   only while the visitor allows statistics. */
(function () {
  'use strict';
  var W = window, D = document, H = D.documentElement, CFG = W.SS_FIRST;
  if (!CFG || !CFG.forms) return;
  var STEP = H.getAttribute('data-step') === 'quiz' ? 'quiz' : 'video';
  var ARM = { video: 'video', quiz: 'quiz' }[H.getAttribute('data-step-arm')] || '';
  var HOW = H.getAttribute('data-step-how') || 'random';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  // one bare address: no display name, list or comment ("text"<a@b.hu>, a@b.hu,c@d.es), so a visitor's words never
  // reach the To line of a reply (the data review of 2026-12-10)
  var MAIL = /^[^\s@"<>(),;:\[\]\\]+@[^\s@"<>(),;:\[\]\\]+\.[^\s@"<>(),;:\[\]\\]+$/;
  var CONTACT = 'hello@socialstream.hu';

  /* ---------------- consent, the arm's cookie, the events ---------------- */
  var allowed = function (k) { return !!(W.pulseConsent && W.pulseConsent[k]); };
  function keep() {
    var secure = location.protocol === 'https:' ? '; Secure' : '';
    if (allowed('statistics')) { if (ARM) D.cookie = 'ss_step=' + ARM + '; Path=/; Max-Age=' + 182 * 86400 + '; SameSite=Lax' + secure; }
    else if (/(?:^|;\s*)ss_step=/.test(D.cookie)) D.cookie = 'ss_step=; Path=/; Max-Age=0';
  }
  // every event says which arm the visitor counts for ("none" after a ?lepes link), which half they see and why
  var STEPS = { first_step: ARM || 'none', step_shown: STEP, step_how: HOW };
  var withSteps = function (p) { var o = {}, k; for (k in STEPS) o[k] = STEPS[k]; for (k in p || {}) o[k] = p[k]; return o; };
  function ga(name, params) { if (allowed('statistics') && typeof W.gtag === 'function') W.gtag('event', name, withSteps(params)); }
  function fb(name, params) { if (allowed('marketing') && typeof W.fbq === 'function') W.fbq('track', name, params); }
  function lead(form) { ga('generate_lead', { form_name: form }); fb('Lead', { content_name: form, content_category: ARM || 'none' }); }
  var said = false;
  function tellStep() { if (!said && ARM && allowed('statistics') && typeof W.gtag === 'function') { said = true; W.gtag('set', 'user_properties', { first_step: ARM }); } }
  keep(); tellStep();
  W.addEventListener('pulse:consent', function () { keep(); setTimeout(tellStep, 1500); });
  W.addEventListener('load', function () { setTimeout(tellStep, 1500); });

  // where the visitor came from, for the contact's record: the ad's utm tags, else another site, else "direct"
  var source = (function () {
    var q = new URLSearchParams(location.search), u = ['utm_source', 'utm_medium', 'utm_campaign'].map(function (k) { return q.get(k) || ''; });
    if (u[0]) return ('utm: ' + u.filter(Boolean).join(' / ')).slice(0, 200);
    try { var r = D.referrer && new URL(D.referrer).host; if (r && r !== location.host) return 'ref: ' + r; } catch (e) {}
    return 'direct';
  }());
  var stepTag = (ARM || 'none') + ' (' + HOW + (ARM !== STEP ? ', shown: ' + STEP : '') + ')';

  // The first visit's source for every form (the owner's decision of 2026-12-10: every lead passes its source to Pulse,
  // so signed contracts can be counted by channel): this page's own (its utm tags, else the site that sent the visitor,
  // else "direct"), and while the visitor allows statistics, the first page's, kept in localStorage (ss_first) for 182
  // days from that first visit; refused statistics remove it.
  var here = (function () {
    var q = new URLSearchParams(location.search), r = '';
    try { r = (D.referrer && new URL(D.referrer).host) || ''; if (r === location.host) r = ''; } catch (e) { r = ''; }
    return { source: (q.get('utm_source') || r || 'direct').slice(0, 100), medium: (q.get('utm_medium') || (r ? 'referral' : 'none')).slice(0, 100),
      campaign: (q.get('utm_campaign') || '').slice(0, 100), landing: location.pathname.slice(0, 200), at: Date.now() };
  }());
  function firstTouch() {
    try {
      if (!allowed('statistics')) { localStorage.removeItem('ss_first'); return here; }
      var t = JSON.parse(localStorage.getItem('ss_first') || 'null');
      if (!t || !t.at || Date.now() - t.at > 182 * 864e5) { t = here; localStorage.setItem('ss_first', JSON.stringify(t)); }
      return t;
    } catch (e) { return here; }
  }
  firstTouch();
  W.addEventListener('pulse:consent', firstTouch);

  /* ---------------- Pulse's spam check: its own solver ---------------- */
  function pulseAltchaPool(url, failText) {
    var K = [], H0 = [];
    for (var p = 2, n = 0; n < 64; p += 1) {
      var prime = true;
      for (var d = 2; d * d <= p; d += 1) if (p % d === 0) { prime = false; break; }
      if (!prime) continue;
      if (n < 8) H0[n] = (Math.pow(p, 1 / 2) % 1) * 4294967296 | 0;
      K[n] = (Math.pow(p, 1 / 3) % 1) * 4294967296 | 0;
      n += 1;
    }
    var w = new Int32Array(64);
    function sha256(msg) {
      var len = msg.length, blocks = (len + 72) >> 6, words = new Int32Array(blocks * 16), Hs = H0.slice(), i, t;
      for (i = 0; i < len; i += 1) words[i >> 2] |= msg[i] << (24 - (i & 3) * 8);
      words[len >> 2] |= 0x80 << (24 - (len & 3) * 8);
      words[blocks * 16 - 1] = len * 8;
      for (var b = 0; b < blocks; b += 1) {
        for (t = 0; t < 16; t += 1) w[t] = words[b * 16 + t];
        for (t = 16; t < 64; t += 1) {
          var x = w[t - 15], y = w[t - 2];
          w[t] = (w[t - 16] + ((x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ (x >>> 3)) + w[t - 7] + ((y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ (y >>> 10))) | 0;
        }
        var a = Hs[0], c1 = Hs[1], c2 = Hs[2], c3 = Hs[3], e = Hs[4], f = Hs[5], g = Hs[6], h = Hs[7];
        for (t = 0; t < 64; t += 1) {
          var t1 = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + ((e & f) ^ (~e & g)) + K[t] + w[t]) | 0;
          var t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + ((a & c1) ^ (a & c2) ^ (c1 & c2))) | 0;
          h = g; g = f; f = e; e = (c3 + t1) | 0; c3 = c2; c2 = c1; c1 = a; a = (t1 + t2) | 0;
        }
        Hs[0] = (Hs[0] + a) | 0; Hs[1] = (Hs[1] + c1) | 0; Hs[2] = (Hs[2] + c2) | 0; Hs[3] = (Hs[3] + c3) | 0;
        Hs[4] = (Hs[4] + e) | 0; Hs[5] = (Hs[5] + f) | 0; Hs[6] = (Hs[6] + g) | 0; Hs[7] = (Hs[7] + h) | 0;
      }
      var out = new Uint8Array(32);
      for (i = 0; i < 8; i += 1) { out[i * 4] = Hs[i] >>> 24; out[i * 4 + 1] = Hs[i] >>> 16; out[i * 4 + 2] = Hs[i] >>> 8; out[i * 4 + 3] = Hs[i]; }
      return out;
    }
    function bytes(hex) { var out = new Uint8Array(hex.length >> 1); for (var i = 0; i < out.length; i += 1) out[i] = parseInt(hex.substr(i * 2, 2), 16); return out; }
    function hex(buf) { var s = ''; for (var i = 0; i < buf.length; i += 1) s += (buf[i] < 16 ? '0' : '') + buf[i].toString(16); return s; }
    function solve(ch, done, fail) {
      var q = ch && ch.parameters;
      if (!q || q.algorithm !== 'SHA-256' || !/^([0-9a-f]{2})+$/.test(q.keyPrefix || '')) { fail(); return; }
      var salt = bytes(q.salt), nonce = bytes(q.nonce), want = bytes(q.keyPrefix), cost = Math.max(1, q.cost | 0), size = q.keyLength || 32;
      var buf = new Uint8Array(salt.length + nonce.length + 4), at = salt.length + nonce.length, counter = 0, started = Date.now();
      buf.set(salt, 0); buf.set(nonce, salt.length);
      (function slice() {
        for (var end = counter + 4000; counter < end; counter += 1) {
          buf[at] = counter >>> 24; buf[at + 1] = counter >>> 16; buf[at + 2] = counter >>> 8; buf[at + 3] = counter;
          var key = sha256(buf);
          for (var r = 1; r < cost; r += 1) key = sha256(key);
          var i = 0;
          while (i < want.length && key[i] === want[i]) i += 1;
          if (i === want.length) {
            done(btoa(JSON.stringify({ challenge: ch, solution: { counter: counter, derivedKey: hex(key.subarray(0, size)), time: Date.now() - started } })));
            return;
          }
        }
        if (counter > 50000000) fail(); else setTimeout(slice, 0);
      }());
    }
    var ready = null, busy = null;
    function fresh(s) { return s && s.expires - Date.now() > 120000; }
    function warm() {
      if (fresh(ready)) return Promise.resolve(ready);
      if (busy) return busy;
      busy = fetch(url, { credentials: 'omit', cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error(failText); return r.json(); })
        .then(function (ch) { return new Promise(function (resolve, reject) { solve(ch, function (payload) { resolve({ payload: payload, expires: (ch.parameters.expiresAt || 0) * 1000 }); }, function () { reject(new Error(failText)); }); }); })
        .then(function (s) { ready = s; busy = null; return s; }, function () { busy = null; throw new Error(failText); });
      return busy;
    }
    function take() { return warm().then(function (s) { if (ready !== s) return take(); ready = null; return s.payload; }); }
    return { warm: function () { warm().catch(function () {}); }, take: take };
  }
  var spam = pulseAltchaPool('/api/public/altcha', 'spam');

  /* ---------------- sending a form to Pulse ---------------- */
  var started = {};
  // k: the form's key in SS_FIRST.forms; data: its fields by the ids the Pulse form was made with (tools/pulse-setup.mjs).
  // The page's address goes without its query: the utm tags are in `source`, and ad click ids stay out of the CRM.
  function send(k, data) {
    var id = CFG.forms[k];
    if (!/^frm_[\w-]+$/.test(id || '')) return Promise.reject(new Error('no form'));
    var t = firstTouch();
    data.step = stepTag; data.source = source;
    data.first_source = t.source; data.first_medium = t.medium; data.first_campaign = t.campaign; data.landing = t.landing; data.lang = H.lang || 'hu';
    return spam.take().then(function (payload) {
      data.__altcha = payload;
      return fetch('/api/public/forms/' + encodeURIComponent(id) + '/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin',
        body: JSON.stringify({ data: data, context: {}, page_url: location.origin + location.pathname, seconds: started[k] ? Math.round((Date.now() - started[k]) / 1000) : null }),
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || 'HTTP ' + r.status); e.status = r.status; throw e; } return j; });
    });
  }
  // the newsletter, only after its box was ticked: its own form, so its consent record and tag exist only then
  function subscribe(email, from) {
    return send('news', { email: email, from: { quiz: 'kvíz', guide: 'útmutató' }[from] || from, __consent: 'yes' }).then(function () { ga('newsletter_signup', { signup_from: from }); });
  }
  // the page's own words for a failed send (site/first.mjs L3, SS_FIRST.t)
  var TX = CFG.t || {};
  function failText(err) {
    return err && err.status === 429 ? (TX.fail429 || 'Túl sok próbálkozás egyszerre. Várj egy percet, és próbáld újra.')
      : (TX.fail || 'Most nem sikerült elküldeni. Próbáld újra, vagy írj nekünk: ' + CONTACT + '.');
  }
  // the form's states: errors on fields (their words are the field's data-err), sending, sent, failed
  function fieldErr(input, msg) {
    var e = $('#' + input.id + '-e');
    if (e) e.textContent = msg || '';
    input.setAttribute('aria-invalid', String(!!msg));
    return !msg;
  }
  function busy(form, on) {
    var s = $('.sending', form), b = $('button[type="submit"]', form);
    s.hidden = !on; b.disabled = on;
    if (on) { s.style.setProperty('--w', '0%'); void s.offsetWidth; requestAnimationFrame(function () { s.style.setProperty('--w', '70%'); }); }
  }
  function failed(form, err) {
    busy(form, false);
    var f = $('.ss-fail', form); f.textContent = failText(err); f.hidden = false;
  }
  // a sent form: its fields go, its own thank-you note (drawn in site/first.mjs) in their place
  function sent(form) {
    busy(form, false);
    $$('.field, .actions, .ss-check, .ss-check-err, h3, .ss-fail', form).forEach(function (n) { n.hidden = true; });
    var s = $('.sent', form); s.hidden = false; s.focus({ preventScroll: true });
    return s;
  }
  function track(form, k) {
    form.addEventListener('focusin', function () { spam.warm(); if (!started[k]) started[k] = Date.now(); });
  }
  // a sign-up closes the pop-up for good, on a domain that has one (CFG.pop: not socialstream.es, which stores nothing)
  var popDone = function () { if (!CFG.pop) return; try { localStorage.setItem('ss_pop', 'done'); } catch (e) {} };

  /* ---------------- the 5-minute video audit ---------------- */
  // a link as typed: "socialstream.hu/x" becomes https://socialstream.hu/x; anything that is not a web address is refused
  function cleanLink(v) {
    v = v.trim();
    if (!/^https?:\/\//i.test(v) && /^[\w-]+(\.[\w-]+)+([/?#]\S*)?$/.test(v)) v = 'https://' + v;
    return /^https?:\/\/[^\s/?#@]+\.[^\s/?#@]+(?:[/?#]\S*)?$/i.test(v) ? v.slice(0, 1000) : '';
  }
  $$('form[data-ss-form="video"]').forEach(function (form) {
    track(form, 'video');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var link = form.elements.link, email = form.elements.email, heard = form.elements.heard, ok = form.elements.__consent, l = cleanLink(link.value), m = email.value.trim(), first = null;
      $('.ss-fail', form).hidden = true;
      if (!fieldErr(link, l ? '' : link.getAttribute('data-err'))) first = link;
      if (!fieldErr(email, MAIL.test(m) ? '' : email.getAttribute('data-err'))) first = first || email;
      if (heard && !fieldErr(heard, heard.value ? '' : heard.getAttribute('data-err'))) first = first || heard;
      if (!fieldErr(ok, ok.checked ? '' : ok.getAttribute('data-err'))) first = first || ok;
      if (first) { first.focus(); return; }
      busy(form, true);
      send('video', { email: m, link: l, heard: heard ? heard.value : '', __consent: 'yes', __hp: form.elements.__hp.value })
        .then(function () { sent(form); lead('video_audit'); popDone(); })
        .catch(function (err) { failed(form, err); });
    });
  });

  /* ---------------- the quiz ---------------- */
  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function el(tag, cls, text) { var n = D.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function arrowed(n, label) { n.appendChild(el('span', null, label)); n.insertAdjacentHTML('beforeend', ARROW); return n; }
  function button(label, cls) { var b = el('button', cls || 'btn'); b.type = 'button'; return arrowed(b, label); }
  function link(href, label) { var a = el('a', 'btn'); a.href = href; return arrowed(a, label); }
  function check(id, text, linkLabel) {
    var lab = el('label', 'ss-check'), box = el('input'), sp = el('span', null, text);
    box.type = 'checkbox'; box.id = id; box.value = 'yes'; lab.appendChild(box);
    if (linkLabel) { var a = el('a', null, linkLabel); a.href = CFG.privacy; sp.appendChild(D.createTextNode(' ')); sp.appendChild(a); }
    lab.appendChild(sp); return lab;
  }
  // the video form is moved under the quiz's middle-band offer while it is wanted there, and put back before the
  // result goes (one form per page, its handler and its thank-you note with it)
  var vform = null, vhome = null;
  function borrowVideo(holder) {
    vform = vform || $('form[data-ss-form="video"]');
    if (!vform) return null;
    if (!vhome) vhome = { parent: vform.parentNode, next: vform.nextSibling };
    holder.appendChild(vform); return vform;
  }
  function giveBackVideo() { if (vform && vhome && vform.parentNode !== vhome.parent) vhome.parent.insertBefore(vform, vhome.next); }

  $$('[data-ss-quiz]').forEach(function (box) {
    var Q; try { Q = JSON.parse($('[data-ss-quiz-data]', box).textContent); } catch (e) { return; }
    var UI = Q.ui || {};
    var QS = Q.questions, start = $('.ss-q-start', box), picks = [], view = null, subscribed = false, email = '', heardAns = '';
    function show(node) { giveBackVideo(); if (view) view.remove(); view = node; box.appendChild(node); start.hidden = true; }
    function focusHead(node) { var h = $('[data-focus]', node); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    function scrollIn() { var r = box.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.6) box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }

    function ask(i) {
      var item = QS[i], node = el('div', 'ss-q-step');
      var top = el('div', 'ss-q-top'), count = el('p', 'ss-q-count', (UI.count || '{i}. kérdés a {n}-ből').replace('{i}', i + 1).replace('{n}', QS.length)), bar = el('div', 'ss-q-bar'), fill = el('i');
      fill.style.width = (i / QS.length * 100) + '%'; bar.appendChild(fill); bar.setAttribute('aria-hidden', 'true');
      top.appendChild(count); top.appendChild(bar);
      var h = el('h3', null, item.q); h.setAttribute('data-focus', ''); h.id = 'ss-q-h';
      node.appendChild(top); node.appendChild(h);
      if (item.help) node.appendChild(el('p', 'ss-q-help', item.help));
      var opts = el('div', 'ss-q-opts'); opts.setAttribute('role', 'group'); opts.setAttribute('aria-labelledby', 'ss-q-h');
      item.a.forEach(function (ans, v) {
        var b = el('button', 'ss-opt', ans[0]); b.type = 'button';
        if (picks[i] === v) b.setAttribute('aria-pressed', 'true');
        b.addEventListener('click', function () { picks[i] = v; spam.warm(); if (i + 1 < QS.length) ask(i + 1); else gate(); });
        opts.appendChild(b);
      });
      node.appendChild(opts);
      if (i > 0) { var back = el('button', 'ss-q-back', UI.back || 'Vissza'); back.type = 'button'; back.addEventListener('click', function () { ask(i - 1); }); node.appendChild(back); }
      show(node); focusHead(node); scrollIn();
      requestAnimationFrame(function () { fill.style.width = ((i + 1) / QS.length * 100) + '%'; });
    }

    // the score, the band and the three slots, by the asset's rule (site/quiz.mjs, slots())
    function tally() {
      var points = {}, noFix = [], score = 0;
      QS.forEach(function (q, i) { var a = q.a[picks[i]]; points[q.key] = a[1]; score += a[1]; if (a[2] === 'noFix') noFix.push(q.key); });
      var band = Q.bands.filter(function (b) { return score <= b.max; })[0];
      var rank = function (k) { return Q.order.indexOf(k); };
      var keys = Object.keys(points).filter(function (k) { return noFix.indexOf(k) < 0; })
        .sort(function (a, b) { return points[a] - points[b] || rank(a) - rank(b); }).slice(0, 3);
      var slots = keys.map(function (k) {
        var q = QS.filter(function (x) { return x.key === k; })[0], f = Q.fixes[k], v = points[k];
        if (v >= 3) return { title: q.topic, text: Q.keep, mail: Q.keep };
        var x = v <= 1 ? f.base : f.fine;
        return { title: x[0], text: x[1], mail: x[2] || x[1] };
      });
      return { score: score, band: band, slots: slots };
    }

    function gate() {
      var r = tally(), g = Q.gate;
      ga('quiz_complete', { quiz_band: r.band.k });
      var form = el('form', 'ss-form ss-q-gate'); form.noValidate = true; form.method = 'post'; form.setAttribute('data-ss-form', 'quiz');
      var h = el('h3', null, g.h); h.setAttribute('data-focus', '');
      form.appendChild(h); form.appendChild(el('p', 'ss-q-lead', g.p));
      form.insertAdjacentHTML('beforeend', '<div class="field"><label for="q-email"></label><input id="q-email" name="email" type="email" autocomplete="email" required aria-describedby="q-email-e"><span class="err" id="q-email-e"></span></div>');
      $('label[for="q-email"]', form).textContent = g.email;
      if (CFG.heard) {
        var hf = el('div', 'field'), hl = el('label', null, CFG.heard.label), hs = el('select'), he = el('span', 'err');
        hl.htmlFor = hs.id = 'q-heard'; hs.name = 'heard'; hs.required = true; he.id = 'q-heard-e'; hs.setAttribute('aria-describedby', 'q-heard-e');
        var none = el('option', null, CFG.heard.pick); none.value = ''; hs.appendChild(none);
        // the page's language shows its own words, Pulse gets the Hungarian value (one set of sources)
        CFG.heard.options.forEach(function (x, j) { var o = el('option', null, (CFG.heard.labels || CFG.heard.options)[j]); o.value = x; hs.appendChild(o); });
        hf.appendChild(hl); hf.appendChild(hs); hf.appendChild(he); form.appendChild(hf);
      }
      var consent = check('q-consent', g.consent, TX.privacy || 'Adatkezelési tájékoztató'); $('input', consent).name = '__consent'; $('input', consent).required = true;
      $('input', consent).setAttribute('aria-describedby', 'q-consent-e');
      form.appendChild(consent); form.appendChild(el('span', 'err ss-check-err')).id = 'q-consent-e';
      var news = check('q-news', Q.news.consent); $('input', news).name = 'news'; form.appendChild(news);
      form.insertAdjacentHTML('beforeend', '<div class="ss-hp" aria-hidden="true"><label for="q-hp">Ezt hagyd üresen</label><input id="q-hp" name="__hp" tabindex="-1" autocomplete="off"></div>');
      var act = el('div', 'actions'), sub = button(g.btn); sub.type = 'submit';
      act.appendChild(sub); act.appendChild(el('p', 'hint', g.small)); form.appendChild(act);
      form.insertAdjacentHTML('beforeend', '<div class="sending" hidden><i></i><span></span></div><p class="err ss-fail" role="alert" hidden></p>');
      $('.sending span', form).textContent = TX.sending || 'Küldjük…';
      var back = el('button', 'ss-q-back', UI.backQ || 'Vissza a kérdésekhez'); back.type = 'button'; back.addEventListener('click', function () { ask(QS.length - 1); });
      form.appendChild(back);
      track(form, 'quiz'); spam.warm(); started.quiz = started.quiz || Date.now();
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var mail = form.elements.email, ok = form.elements.__consent, m = mail.value.trim(), first = null;
        $('.ss-fail', form).hidden = true;
        var heard = form.elements.heard;
        if (!fieldErr(mail, MAIL.test(m) ? '' : g.errMail)) first = mail;
        if (heard && !fieldErr(heard, heard.value ? '' : CFG.heard.err)) first = first || heard;
        if (!fieldErr(ok, ok.checked ? '' : g.errConsent)) first = first || ok;
        if (first) { first.focus(); return; }
        busy(form, true);
        var data = { email: m, quiz_score: String(r.score), heard: heard ? heard.value : '', __consent: 'yes', __hp: form.elements.__hp.value,
          answers: QS.map(function (q, i) { return (i + 1) + '. ' + q.q + ' ' + q.a[picks[i]][0]; }).join('\n') };
        r.slots.forEach(function (s, i) { data['fix_' + (i + 1)] = s.title; data['fix_' + (i + 1) + '_text'] = s.mail; });
        send(r.band.k, data).then(function () {
          email = m; heardAns = heard ? heard.value : ''; lead('quiz'); popDone();
          var wants = form.elements.news.checked && !subscribed;
          shown(r, wants || subscribed);
          if (wants) subscribe(m, 'quiz').then(function () { subscribed = true; newsNote(Q.news.done); }, function () { newsNote(Q.news.fail); });
          else if (subscribed) newsNote(Q.news.done);
        }).catch(function (err) { failed(form, err); });
      });
      show(form); focusHead(form); scrollIn();
      ga('quiz_gate', { quiz_band: r.band.k });
    }

    // the result's line about the newsletter (under the lowest band's offer, or after the gate's box was ticked)
    function newsNote(text) { var n = view && $('.ss-q-newsnote', view); if (n) { n.textContent = text; n.hidden = false; } }

    // news: the newsletter box was ticked at the gate (or before), so the offer doesn't ask again
    function shown(r, news) {
      var b = r.band, node = el('div', 'ss-q-result'), sc = (Q.result.score || 'Az eredményed: {n} a 21-ből.').split('{n}');
      // the English asset's thank-you lines above the result (the address as text only)
      if (Q.thanks) { var th = el('div', 'ss-q-thanks'); th.appendChild(el('p', 'ss-q-k', Q.thanks.h)); th.appendChild(el('p', 'ss-q-lead', Q.thanks.p.replace('{email}', email))); node.appendChild(th); }
      node.appendChild(el('p', 'ss-q-count', sc[0].trim()));
      var big = el('p', 'ss-q-score'), num = el('span', null, reduce ? String(r.score) : '0');
      big.appendChild(num); big.appendChild(el('small', null, ' ' + (sc[1] || '').trim())); node.appendChild(big);
      var h = el('h3', null, b.name); h.setAttribute('data-focus', '');
      node.appendChild(h); node.appendChild(el('p', 'ss-q-lead', b.text)); node.appendChild(el('p', 'ss-q-note', Q.result.note));
      node.appendChild(el('p', 'ss-q-k', Q.result.three));
      var ol = el('ol', 'ss-q-fixes');
      r.slots.forEach(function (s) { var li = el('li'); li.appendChild(el('b', null, s.title)); li.appendChild(el('span', null, s.text)); ol.appendChild(li); });
      node.appendChild(ol);
      // the band's offer (quiz.md, section 4)
      var o = b.offer, off = el('div', 'ss-q-offer');
      off.appendChild(el('h4', null, o.h)); o.p.forEach(function (t) { off.appendChild(el('p', null, t)); });
      var act = el('div', 'actions');
      if (o.to === 'guide' && CFG.guide) {
        var dl = link(CFG.guide, o.btn); dl.setAttribute('download', '');
        dl.addEventListener('click', function () { ga('quiz_offer_click', { offer: 'guide', quiz_band: b.k }); ga('file_download_guide', {}); });
        act.appendChild(dl); off.appendChild(act);
        // "Ha szólunk, amikor kész van, pipáld be lent": the newsletter box, unless it was ticked at the gate
        if (!news) {
          var nb = check('q-news2', Q.news.consent), go = button(Q.news.btn, 'ss-q-back ss-q-news');
          go.addEventListener('click', function () {
            if (!$('input', nb).checked) { $('input', nb).focus(); return; }
            go.disabled = true;
            subscribe(email, 'quiz').then(function () { subscribed = true; nb.hidden = true; go.hidden = true; newsNote(Q.news.done); }, function () { go.disabled = false; newsNote(Q.news.fail); });
          });
          off.appendChild(nb); off.appendChild(go);
        }
      } else if (o.to === 'video') {
        var want = button(o.btn), holder = el('div', 'ss-q-video');
        want.addEventListener('click', function () {
          ga('quiz_offer_click', { offer: 'video', quiz_band: b.k });
          var f = borrowVideo(holder);
          if (!f) { location.href = (CFG.audit || '/ingyenes-audit/') + '?lepes=video#audit'; return; }
          want.hidden = true;
          if (!f.elements.email.value) f.elements.email.value = email;
          // the gate already asked where they heard of us: the video form takes the same answer
          if (f.elements.heard && !f.elements.heard.value && heardAns) f.elements.heard.value = heardAns;
          f.elements.link.focus();
        });
        act.appendChild(want); off.appendChild(act); off.appendChild(holder);
      } else if (CFG.booking) {
        var book = link(CFG.booking, o.btn);
        book.addEventListener('click', function () { ga('quiz_offer_click', { offer: 'booking', quiz_band: b.k }); });
        act.appendChild(book); off.appendChild(act);
      }
      // an offer without the guide that still asks about the newsletter (the English and Spanish lowest band)
      if (o.news && o.to !== 'guide' && !news) {
        var nb2 = check('q-news2', Q.news.consent), go2 = button(Q.news.btn, 'ss-q-back ss-q-news');
        go2.addEventListener('click', function () {
          if (!$('input', nb2).checked) { $('input', nb2).focus(); return; }
          go2.disabled = true;
          subscribe(email, 'quiz').then(function () { subscribed = true; nb2.hidden = true; go2.hidden = true; newsNote(Q.news.done); }, function () { go2.disabled = false; newsNote(Q.news.fail); });
        });
        off.appendChild(nb2); off.appendChild(go2);
      }
      off.appendChild(el('p', 'ss-q-newsnote')).hidden = true;
      node.appendChild(off);
      if (Q.again) { var ag = el('p', 'ss-q-note'); ag.appendChild(el('b', null, Q.again.h + ' ')); ag.appendChild(D.createTextNode(Q.again.p + ' ' + Q.again.q)); node.appendChild(ag); }
      var again = el('button', 'ss-q-back', UI.again || 'Újrakezdem'); again.type = 'button';
      again.addEventListener('click', function () { picks = []; ask(0); });
      node.appendChild(again);
      show(node); focusHead(node);
      // the score counts up; a tab in the background draws no frames, so the real number is set after a second anyway
      if (!reduce) { var t0 = performance.now(); (function tick(t) { var k = Math.min(1, (t - t0) / 900); num.textContent = String(Math.round(r.score * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); }(t0)); }
      setTimeout(function () { num.textContent = String(r.score); }, 1000);
    }

    $('[data-ss-start]', start).addEventListener('click', function () { ga('quiz_start', {}); spam.warm(); ask(0); });
  });

  /* ---------------- the first step seen: once per page, for the split's numbers ---------------- */
  var block = $('.ss-only-' + STEP);
  if (block && 'IntersectionObserver' in W) {
    var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { ga('first_step_view', {}); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(block);
  }

  /* ---------------- the pop-up with the free guide ---------------- */
  var pop = $('#ss-pop');
  if (pop) {
    var box2 = $('.ss-pop-box', pop), gform = $('form', pop), last = null, openNow = false, done = false, DAYS = 14;
    var seen = function () { try { var v = localStorage.getItem('ss_pop'); return v === 'done' || (v && Date.now() - +v < DAYS * 864e5); } catch (e) { return false; } };
    var later = function () { try { localStorage.setItem('ss_pop', String(Date.now())); } catch (e) {} };
    // not over the cookie banner, not while the visitor is typing in a form, not twice on a page
    function tryOpen() {
      if (done || openNow || seen()) return;
      if ((W.PulseConsent && W.PulseConsent.isOpen && W.PulseConsent.isOpen()) || (D.activeElement && D.activeElement.closest && D.activeElement.closest('form, [data-ss-quiz]'))) { setTimeout(tryOpen, 3000); return; }
      openNow = done = true; last = D.activeElement; pop.hidden = false; H.classList.add('ss-pop-open');
      box2.focus({ preventScroll: true }); ga('guide_popup_view', {});
    }
    function close() { if (!openNow) return; openNow = false; pop.hidden = true; H.classList.remove('ss-pop-open'); later(); if (last && last.focus) last.focus({ preventScroll: true }); }
    $$('[data-ss-close]', pop).forEach(function (b) { b.addEventListener('click', close); });
    pop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('a[href], button:not([disabled]), input:not([tabindex="-1"]):not([type="hidden"])', box2).filter(function (n) { return n.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && (D.activeElement === f[0] || D.activeElement === box2)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && D.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    // when: after 30 seconds on the page, past 60% of it, or a computer's mouse leaving at the top after 8 seconds
    if (!seen()) {
      var t0 = Date.now();
      setTimeout(tryOpen, 30000);
      var onScroll = function () { var h = D.documentElement.scrollHeight - innerHeight; if (h > 0 && scrollY / h > 0.6) { removeEventListener('scroll', onScroll); tryOpen(); } };
      addEventListener('scroll', onScroll, { passive: true });
      D.addEventListener('mouseout', function (e) { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - t0 > 8000) tryOpen(); });
    }
    track(gform, 'guide');
    $('[data-ss-dl]', gform).addEventListener('click', function () { ga('file_download_guide', {}); });
    gform.addEventListener('submit', function (e) {
      e.preventDefault();
      var mail = gform.elements.email, m = mail.value.trim(), wants = gform.elements.news.checked;
      $('.ss-fail', gform).hidden = true;
      if (!fieldErr(mail, MAIL.test(m) ? '' : mail.getAttribute('data-err'))) { mail.focus(); return; }
      busy(gform, true);
      send('guide', { email: m, __hp: gform.elements.__hp.value })
        .then(function () {
          var s = sent(gform), note = $('.ss-news-note', s);
          lead('guide'); popDone();
          if (wants) subscribe(m, 'guide').then(function () { note.textContent = note.getAttribute('data-done'); note.hidden = false; }, function () { note.textContent = note.getAttribute('data-fail'); note.hidden = false; });
        })
        .catch(function (err) { failed(gform, err); });
    });
  }
}());
