// The quiz with an instant score (the first step's half B, since 2026-12-10), word for word from the marketing session's
// asset (SocialStream Content/brain/marketing/assets/quiz.md, "Mennyire dolgozik neked a marketinged?"): 7 questions,
// 0 to 21 points, three bands, a library of fixes (a basic one for 0 or 1 point, a refinement for 2), the three weakest
// answers' fixes, an offer per band. site/first.mjs puts this on the page as JSON for first.js; tools/pulse-setup.mjs
// takes the fix titles from it as the only answers its quiz forms accept, so the result email can name them safely.
import { QUIZ_EN } from './quiz-en.mjs';
import { QUIZ_ES } from './quiz-es.mjs';

export const QUIZ = {
  title: 'Mennyire dolgozik neked a marketinged?',
  lead: 'Posztolsz, hirdetsz, de nem tudod, mi működik? Válaszolj 7 rövid kérdésre. Kapsz egy pontszámot és a három dolgot, amit először javítanál.',
  self: 'Ez a te válaszaidból készül önértékelés. Nem átvilágítás, és nem hasonlít téged senkihez.',
  start: 'Kezdem',
  intro: 'Válaszolj 7 rövid kérdésre. Kapsz egy pontszámot és a három dolgot, amit először javítanál.',
  // each answer's points; noFix marks the answer that scores but never counts among the weakest ("not advertising")
  questions: [
    { key: 'meres', topic: 'Mérés', q: 'Fent van a weboldaladon a Meta pixel és a Google tag?',
      help: 'Ezek két apró kód, amelyek megmondják a hirdetési fióknak, ki járt az oldaladon. Nélkülük nem látod, mit hozott a hirdetés, és nem tudod újra megmutatni a hirdetést azoknak, akik már jártak nálad.',
      a: [['Mindkettő fent van, és ellenőriztem a hirdetési fiókban, hogy mér', 3], ['Mindkettő fent van, de nem ellenőriztem, hogy mér', 2], ['Csak az egyik van fent, vagy nem vagyok biztos benne', 1], ['Egyik sincs fent, vagy fogalmam sincs', 0]] },
    { key: 'elso', topic: 'Első lépés', q: 'Mit tud tenni egy látogató, aki még nem akar vásárolni vagy ajánlatot kérni?',
      a: [['Van kis lépés (például letöltés, kvíz, feliratkozás), az adatát elmentjük, és automatikusan kap választ', 3], ['Van kis lépés, de a választ kézzel küldjük, vagy nem mindig', 2], ['Csak a kapcsolat oldalt vagy a telefonszámot látja', 1], ['Nincs. Vagy vásárol, vagy elmegy', 0]] },
    { key: 'video', topic: 'Rövid videó gyakorisága', q: 'Milyen gyakran megy ki új rövid videó (Reels, TikTok, Shorts)?',
      a: [['Hetente többször', 3], ['Nagyjából hetente egyszer', 2], ['Havonta néhányszor, nem rendszeresen', 1], ['Alig vagy egyáltalán nem', 0]] },
    { key: 'hook', topic: 'Hook', q: 'A videóid első másodperce kimondja vagy megmutatja, miért érdemes tovább nézni?',
      help: 'A hook az első egy-két másodperc, ami megállítja a görgetést. Például egy kérdés, egy állítás vagy egy meglepő kép.',
      a: [['Igen, tudatosan írjuk, és többféle nyitást kipróbálunk', 3], ['A legtöbbnél igen, de nem teszteljük', 2], ['Néha, inkább érzésre', 1], ['Nem. Bemutatkozással, logóval vagy zenével indulnak', 0]] },
    { key: 'honnan', topic: 'Honnan jön a vevő', q: 'Tudod, melyik csatorna hozta az utolsó néhány vevődet vagy megkeresésedet?',
      a: [['Igen, követjük (például megkérdezzük, vagy mérjük), és le is írjuk', 3], ['Nagyjából tudom, mert megkérdezem őket', 2], ['Tippelek', 1], ['Nem tudom', 0]] },
    { key: 'oldal', topic: 'A hirdetés oldala', q: 'Hová érkezik, aki rákattint a hirdetésedre?',
      a: [['Minden hirdetésnek van saját oldala, ami pontosan azt ígéri, amit a hirdetés', 3], ['Néhány hirdetésnek van saját oldala', 2], ['A főoldalra vagy egy általános oldalra', 0], ['Jelenleg nem hirdetek', 2, 'noFix']] },
    { key: 'koveto', topic: 'Utánkövetés', q: 'Mi történik azzal, aki feliratkozik vagy megkeres, de nem vásárol azonnal?',
      a: [['Automatikus e-mail sorozatot kap, és később is írunk neki', 3], ['Van hírlevelünk vagy lista, de nincs automatikus követés', 2], ['Kézzel válaszolok, amikor eszembe jut', 1], ['Semmi. Nincs lista, és nem követjük', 0]] },
  ],
  // a tie between equally weak answers: this order decides
  order: ['meres', 'elso', 'honnan', 'oldal', 'hook', 'koveto', 'video'],
  // the library: base for an answer of 0 or 1 point, fine for 2; [title, text]
  fixes: {
    meres: { base: ['Tedd fel a pixelt és a tag-et, és ellenőrizd.', 'Addig kár hirdetésre költeni, amíg nem látod, mi történik az oldalon a kattintás után. Tedd fel a Meta pixelt és a Google tag-et az oldal minden oldalára. Utána nézd meg a hirdetési fiókokban, hogy érkezik-e látogatás. Ha az oldal sütiket használ, kell hozzá hozzájárulási sáv is.',
        // the email's version: Pulse keeps at most 200 characters per answer option (tools/pulse-setup.mjs), so the email
        // drops this text's first sentence; the page shows it whole
        'Tedd fel a Meta pixelt és a Google tag-et az oldal minden oldalára. Utána nézd meg a hirdetési fiókokban, hogy érkezik-e látogatás. Ha az oldal sütiket használ, kell hozzá hozzájárulási sáv is.'],
      fine: ['Állíts be eseményt a legfontosabb lépésre.', 'Ha már mér, jelöld meg a legfontosabb lépést (például az ajánlatkérést vagy a vásárlást), hogy a fiók ne kattintást, hanem eredményt számoljon.'] },
    elso: { base: ['Adj egy kis első lépést.', 'Aki ma nem akar vásárolni, annak is kell valami, amit meg tud tenni két perc alatt: egy letölthető anyag, egy rövid kvíz vagy egy feliratkozás. Mentsd el az adatot, és küldj automatikus választ.'],
      fine: ['Küldj azonnali, automatikus választ.', 'Ha van kis lépés, de a válasz kézzel megy, automatizáld. Az érdeklődő akkor a legmelegebb, amikor feliratkozik.'] },
    honnan: { base: ['Kérdezd meg minden új vevőtől, honnan talált rád.', 'Egy mondat az árajánlat vagy a rendelés űrlapján elég. Egy táblázatba írd be csatornánként. Pár hét múlva látni fogod, mire érdemes költeni.'],
      fine: ['Kösd össze a kérdést a méréssel.', 'Vesd össze, amit az ügyfelek mondanak, azzal, amit a hirdetési fiók mutat. Ahol eltér, ott van a tanulság.'] },
    oldal: { base: ['Építs külön oldalt a hirdetésnek.', 'A főoldal sok mindenről szól, a hirdetés egy dologról. Az oldal első mondata mondja ki ugyanazt, amit a hirdetés ígért, és egy dologra hívjon.'],
      fine: ['Építs saját oldalt a többi hirdetéshez is.', 'Kezdd azzal a hirdetéssel, amire a legtöbb pénz megy, és ott hasonlíts össze két változatot.'] },
    hook: { base: ['Írd át minden videó első másodpercét.', 'Az első másodperc mondja ki, mit kap, aki nézi. Írj ugyanahhoz a videóhoz három nyitást, és nézd meg, melyiknél maradnak meg többen.'],
      fine: ['Teszteld a nyitásokat.', 'Ugyanazt a videót tedd ki két különböző nyitással, és jegyezd fel, melyik tartja meg jobban a nézőt. Ami nyert, azt használd a következőnél is.'] },
    koveto: { base: ['Állíts be egy rövid, automatikus e-mail sorozatot.', 'Három levél elég: üdvözlés, egy hasznos tanács, egy ajánlat. Aki feliratkozik, ne maradjon válasz nélkül.'],
      fine: ['Egészítsd ki a hírlevelet automatikus sorozattal.', 'A hírlevél a mindenkinek szól. Az automatikus sorozat azt a személyt éri el, aki éppen most érdeklődött.'] },
    video: { base: ['Válassz egy ritmust, amit tartani tudsz.', 'Inkább hetente egy videó, mint két hétig napi egy, utána semmi. Készíts egyszerre többet, és ütemezd.'],
      fine: ['Duplázd meg azt, ami működik.', 'Nézd meg, melyik videód tartotta meg a legtöbb nézőt, és csinálj hasonlót.'] },
  },
  // a 3-point answer among the three: no fix, this line
  keep: 'Tartsd így, és nézd meg havonta.',
  // the bands, each with its own Pulse form (so its own reply email); offer.to: 'guide', 'video' or 'booking'
  bands: [
    { k: 'quizLow', max: 7, name: 'Az alapok hiányoznak',
      text: 'Ez nem ítélet. Egyszerűen azt jelenti, hogy most több alapelem hiányzik, és ezek nélkül a tartalom és a hirdetés könnyen elfolyik. A jó hír: a legtöbb alap nem kerül nagy pénzbe. Idő és sorrend kérdése. Menj a három leggyengébb ponttól.',
      offer: { h: 'Itt még nem az ügynökség a következő lépés. Ez a jó hír.', p: ['Kérd el az ingyenes letölthető anyagot, és iratkozz fel a hírlevelünkre. Gyakorlati tanácsokat írunk arról, hogyan indulj el magad.', 'Egy kurzus is készül azoknak, akik még nem állnak készen az ügynökségre. Még nem kapható. Ha szólunk, amikor kész van, pipáld be lent.'], btn: 'Letöltöm az ingyenes anyagot', to: 'guide' } },
    { k: 'quizMid', max: 14, name: 'Fut, de szivárog',
      text: 'Dolgozik már valami nálad, ez látszik. De van néhány pont, ahol az érdeklődők vagy az adat elfolyik, és ezt valószínűleg nem látod, mert nem mérsz mindent. Ezek a legolcsóbban javítható helyek. A három leggyengébb ponttól érdemes indulni.',
      offer: { h: 'Ne találgass. Nézzük meg együtt, 5 percben.', p: ['Küldd el a weboldalad vagy egy hirdetésed linkjét. Mi küldünk vissza egy rövid képernyőfelvételt, rajta, mit látunk és mit javítanánk. Nincs hívás, nincs kötelezettség.'], btn: 'Kérem az 5 perces videós auditot', to: 'video' } },
    { k: 'quizHigh', max: 21, name: 'Jó úton, jöhet a finomhangolás',
      text: 'Az alapok többségében rendben vannak, ez nem mindenkinek jön össze. Ettől még a hézag nem tűnt el: a leggyengébb három pont általában az, ahol még a legtöbb van. Ezeken érdemes csiszolni. Ha már jól megy, a következő kérdés az, hogyan lehet többet kihozni belőle, és ehhez hasznos egy külső szem.',
      offer: { h: 'Beszéljünk arról, mit lehet még kihozni.', p: ['Egy rövid beszélgetésen megnézzük, hol tartasz, és őszintén megmondjuk, miben tudunk segíteni, és miben nem. Nincs kötelezettség.'], btn: 'Időpontot foglalok', to: 'booking' } },
  ],
  result: { score: 'Az eredményed: {n} a 21-ből.', note: 'Ez az önértékelésed alapján készült. Nem néztünk bele a fiókjaidba, és nem hasonlítunk másokhoz.', three: 'A három dolog, amit először javítanál' },
  gate: {
    h: 'Kész. Az eredményed megvan.',
    p: 'Add meg az e-mail címed, és megmutatjuk a pontszámod, a sávodat és a három dolgot, amit először javítanál. Ugyanezt el is küldjük e-mailben, hogy később is megtaláld.',
    email: 'E-mail cím',
    consent: 'Elfogadom, hogy a SocialStream a megadott e-mail címemre elküldi a kvíz eredményét, és eltárolja a válaszaimat ennek érdekében. Bármikor kérhetem a törlésüket.',
    btn: 'Megmutatom az eredményem',
    small: 'Csak az e-mail címet kérjük. Névre, telefonszámra nincs szükségünk.',
    errMail: 'Ez az e-mail cím nem tűnik érvényesnek. Nézd meg még egyszer.',
    errConsent: 'Az eredmény elküldéséhez kell ez a jelölés.',
  },
  // the newsletter box under the gate (optional, unticked), and again under the lowest band's offer ("pipáld be lent")
  // when it wasn't ticked at the gate; the button and the two lines after it are new words (COPY.md)
  news: { btn: 'Feliratkozom', done: 'Köszönjük, feliratkoztál a hírlevelünkre.', fail: 'A feliratkozás most nem sikerült. Próbáld újra később.' },
  // the small words on screen (new, COPY.md)
  ui: { count: '{i}. kérdés a {n}-ből', back: 'Vissza', backQ: 'Vissza a kérdésekhez', again: 'Újrakezdem' },
};

// The newsletter's consent, word for word the quiz asset's optional box; the pop-up uses the same box (site/first.mjs),
// so one sentence means one kind of record in Pulse (the "news" form, tools/pulse-setup.mjs).
export const NEWS_CONSENT = 'Szeretnék hírlevelet kapni a SocialStreamtől marketing tanácsokkal, és értesítést arról, ha a készülő kurzus elindul. Bármikor leiratkozhatok, egy kattintással.';
QUIZ.newsConsent = NEWS_CONSENT;

// the quiz in each language (since 2026-12-10: the English and Spanish assets, site/quiz-en.mjs and -es.mjs), the same
// questions, points, bands and rule in each
export const QUIZZES = { hu: QUIZ, en: QUIZ_EN, es: QUIZ_ES };

// What a result email may say in a fix's place, and nothing else: the quiz forms take these as their answers' only
// options (Pulse refuses any other value), so nobody can put words of their own into an email sent to an address they
// typed. TITLES: each fix's title, or an area's name for a slot that needs no fix; TEXTS: each fix's text (the email's
// version where it has one), or the "keep" line. Pulse keeps at most 200 characters of an option, hence the check.
export const fixLists = (l = 'hu') => {
  const Q = QUIZZES[l];
  return { titles: [...new Set([...Object.values(Q.fixes).flatMap(f => [f.base[0], f.fine[0]]), ...Q.questions.map(q => q.topic)])],
    texts: [...new Set([...Object.values(Q.fixes).flatMap(f => [f.base[2] || f.base[1], f.fine[2] || f.fine[1]]), Q.keep])] };
};
for (const l of Object.keys(QUIZZES)) { const { titles, texts } = fixLists(l); for (const t of [...titles, ...texts]) if (t.length > 200) throw new Error(`quiz (${l}) option over Pulse's 200 characters: ${t.slice(0, 60)}…`); }
export const { titles: FIX_TITLES, texts: FIX_TEXTS } = fixLists('hu');

// The three slots of a result, as the asset's rule picks them (quiz.md, "Hogyan választja ki a rendszer"): the questions
// sorted by their points, fewest first, "not advertising" left out, a tie decided by QUIZ.order; 0 or 1 point gives the
// basic fix, 2 the refinement, 3 the area's name and the "keep" line. points: { key: points } of the seven answers;
// noFix: the keys whose answer is never a fix. Returns [{ key, title, text, mail }]. first.js's tally() is the same
// rule in the browser: change both together (the preview test of 2026-12-10 compared them on the same answers).
export function slots(points, noFix = [], l = 'hu') {
  const Q = QUIZZES[l], rank = k => Q.order.indexOf(k);
  return Object.keys(points).filter(k => !noFix.includes(k)).sort((a, b) => points[a] - points[b] || rank(a) - rank(b)).slice(0, 3).map(k => {
    const q = Q.questions.find(x => x.key === k), f = Q.fixes[k], v = points[k];
    if (v >= 3) return { key: k, title: q.topic, text: Q.keep, mail: Q.keep };
    const [title, text, mail] = v <= 1 ? f.base : f.fine;
    return { key: k, title, text, mail: mail || text };
  });
}
