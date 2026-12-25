/* Rokonszavak – játékmotor. Két mód:
   RSZ.mode = "aktualis" : a főoldal, a mai feladvány, számít a statisztikába
   RSZ.mode = "archiv"   : egy régi feladvány aloldala, NEM számít a statisztikába
   A mai feladványt a böngésző választja ki, budapesti idő szerint: éjfélkor
   mindenkinél egyszerre vált, bárhol van a látogató. */
(function () {
  var CFG = window.RSZ || { mode: "aktualis" };
  var PUZZLES = (window.FELADVANYOK || []).slice().sort(function (a, b) { return a.start < b.start ? -1 : 1; });
  /* Sortörés helye: a munkafüzetben „Csillag|szóró” azt jelenti, hogy a csempén ott törjön a szó.
     A jelet itt rögtön levesszük, a játék mindenhol a jel nélküli szót használja; a részeket a TORES őrzi. */
  var TORES = {};
  PUZZLES.forEach(function (p) {
    p.groups.forEach(function (g) {
      g.words = g.words.map(function (w) {
        if (w.indexOf("|") === -1) return w;
        var tiszta = w.split("|").join("");
        TORES[tiszta] = w.split("|");
        return tiszta;
      });
    });
  });
  var MAX_MISTAKES = 4;
  var STORAGE_KEY = "rokonszavak-v1";
  var MONTHS = ["január","február","március","április","május","június","július","augusztus","szeptember","október","november","december"];
  var DAYS = ["vasárnap","hétfő","kedd","szerda","csütörtök","péntek","szombat"];
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);

  function parseDate(s) { var p = s.split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function formatDay(d) { return MONTHS[d.getMonth()] + " " + d.getDate() + "."; }
  function longDay(d) { var n = DAYS[d.getDay()]; return n.charAt(0).toUpperCase() + n.slice(1) + ", " + formatDay(d); }

  /* Budapesti idő részei. A formatToParts nem függ attól, milyen sorrendben írja ki a dátumot a böngésző. */
  function budapestParts() {
    var out = {};
    new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Budapest", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (p) { out[p.type] = p.value; });
    return out;
  }
  /* A mai nap (ÉÉÉÉ-HH-NN) Budapesten. Helyi teszteléshez: localhost/?ma=2026-09-25 */
  function budapestToday() {
    var fake = params.get("ma");
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /^\d{4}-\d{2}-\d{2}$/.test(fake || "")) return fake;
    var p = budapestParts();
    return p.year + "-" + p.month + "-" + p.day;
  }
  /* A legutóbbi feladvány, amely adott napon vagy előtte indult. */
  function pickCurrent(day) {
    var found = null;
    PUZZLES.forEach(function (p) { if (p.start <= day) found = p; });
    return found;
  }
  /* Hangok (assets/hang.js). Ha a hangfájl nincs betöltve, egyszerűen csendben marad. */
  function hang(nev, a) { if (window.rszHang) window.rszHang(nev, a); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- tárolás ---------- */
  function freshStore() {
    return { progress: {}, archiv: {}, archivDone: {}, stats: { played: 0, wins: 0, lost: 0, streak: 0, best: 0, lastWonId: null, dist: [0, 0, 0, 0] } };
  }
  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return freshStore();
      var d = JSON.parse(raw), base = freshStore();
      return { progress: d.progress || {}, archiv: d.archiv || {}, archivDone: d.archivDone || {}, stats: Object.assign(base.stats, d.stats || {}) };
    } catch (e) { return freshStore(); }
  }
  var store = loadStore();

  /* ---------- melyik feladvány ---------- */
  if (params.has("reset")) {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    location.replace(location.pathname);
  }
  var today = budapestToday();
  var currentPuzzle = pickCurrent(today);
  /* Ha mára nincs feladvány, a legutóbbi jelenik meg újra: ez nem számít új napnak a sorozatban. */
  var isFallback = !!currentPuzzle && currentPuzzle.start !== today;
  function byId(id) { return PUZZLES.filter(function (p) { return String(p.id) === String(id); })[0]; }

  var testId = params.get("teszt");
  var testMode = CFG.mode === "aktualis" && !!byId(testId);
  var archive = CFG.mode === "archiv";
  var puzzle, isPreview = false;

  if (archive) {
    puzzle = byId(CFG.id);
  } else if (testMode) {
    puzzle = byId(testId);
  } else if (currentPuzzle) {
    puzzle = currentPuzzle;
  } else {
    puzzle = PUZZLES[0]; isPreview = true;
  }
  /* A szabályok oldalán nincs játéktábla, ezért a példát a korai kilépés előtt rajzoljuk ki. */
  if ($("rules-example")) {
    $("rules-example").appendChild(familyCard({ level: 3, title: "Csillagjegyek", words: ["Rák", "Kos", "Bak", "Oroszlán"], note: "Mind állatok is, de itt a csillagjegy a közös." }, false));
  }
  if (!puzzle || !$("grid")) return;

  var isLivePuzzle = currentPuzzle && puzzle.id === currentPuzzle.id;
  var countsForStats = !archive && !testMode;
  var onFallback = isFallback && !archive && !testMode;
  var nextPuzzle = PUZZLES.filter(function (p) { return p.start > today; })[0] || null;
  var prevIndex = PUZZLES.indexOf(puzzle) - 1;
  var prevPuzzleId = prevIndex >= 0 ? PUZZLES[prevIndex].id : null;

  function slot() { return archive ? store.archiv : store.progress; }
  function save() {
    if (testMode) return;
    slot()[puzzle.id] = state;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {}
  }

  /* ---------- állapot ---------- */
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  var allWords = [];
  puzzle.groups.forEach(function (g) { allWords = allWords.concat(g.words); });
  function newState() { return { order: shuffle(allWords), solved: [], mistakes: 0, guesses: [], status: "playing" }; }

  /* Ha egy feladvány szavait utólag javítani kellett, a régi mentett állás olyan szavakra
     hivatkozhat, amik már nincsenek benne. Félbehagyott játéknál tiszta tábla jár; befejezett
     játéknál az eredmény marad (a statisztika nem a szavakból számol), csak a szólista frissül. */
  function sameWords(order) {
    return Array.isArray(order) && order.length === allWords.length &&
      allWords.every(function (w) { return order.indexOf(w) > -1; });
  }
  function repair(st) {
    if (st.status === "playing") {
      var fresh = newState();
      if (st.startedAt) fresh.startedAt = st.startedAt; /* így a game_start nem mérődik kétszer */
      return fresh;
    }
    st.order = shuffle(allWords); st.guesses = [];
    return st;
  }
  var repaired = false;
  [store.progress, store.archiv, store.archivDone].forEach(function (bucket) {
    var old = bucket[puzzle.id];
    if (old && !sameWords(old.order)) { bucket[puzzle.id] = repair(old); repaired = true; }
  });
  if (repaired && !testMode) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {} }

  var mainDone = store.progress[puzzle.id] && store.progress[puzzle.id].status !== "playing";
  var archDone = store.archivDone[puzzle.id];
  var state = testMode ? newState() : (slot()[puzzle.id] || newState());
  var selected = [];

  /* ---------- mérés (GA4) ----------
     Csak a statisztikába számító játék küld eseményeket; az archív játék csak egy
     archive_start-ot. Tesztmód és előzetes semmit. A hozzájárulást a suti.js ellenőrzi. */
  var tracksGame = countsForStats && !isPreview;
  function track(name, params) {
    if (testMode || isPreview || !window.rszEsemeny) return;
    var p = { puzzle_id: String(puzzle.id) };
    for (var k in params) p[k] = params[k];
    window.rszEsemeny(name, p);
  }
  function gameEvent(name, params) { if (tracksGame) track(name, params); }
  /* Az első koppintásnál: game_start (vagy archive_start), feladványonként egyszer.
     A kezdés ideje a mentett állásba kerül, így a játékidő újratöltés után is stimmel. */
  function markStart() {
    if (state.startedAt || state.status !== "playing") return;
    state.startedAt = Date.now();
    save();
    if (archive) track("archive_start");
    else gameEvent("game_start");
  }

  /* ---------- megjelenítés ---------- */
  var toastTimer, toastShownAt = 0, toastSticky = false;
  /* sticky: a toast a játékos következő lépéséig kint marad (de legalább 3 másodpercig).
     Enélkül 2,4 másodperc után eltűnik. */
  function toast(msg, sticky) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg; t.hidden = false;
    t.style.animation = "none"; void t.offsetWidth; t.style.animation = "";
    clearTimeout(toastTimer);
    toastShownAt = Date.now(); toastSticky = !!sticky;
    if (!sticky) toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }
  /* A játékos lépett (kijelölt, törölt, kevert, küldött): a kint maradó toast mehet. */
  function releaseToast() {
    if (!toastSticky) return;
    toastSticky = false;
    var t = $("toast");
    toastTimer = setTimeout(function () { t.hidden = true; }, Math.max(0, 3000 - (Date.now() - toastShownAt)));
  }
  /* Mikulás-effekt: sapka a csoport címén, hóesés, és a csomag tartalma a saját szavára pottyan.
     mikulasEffekt(card, animate) — card = a megfejtett csoport .family eleme. */
  var MK_SVG = {
    sapka: '<svg viewBox="0 0 26 24"><path d="M3 19C5 9 11 3 18 4c3 .5 5 3 4.5 7" fill="#D7263D"/><path d="M18 4c3 .5 5 3 4.5 7" fill="none" stroke="#A81B2E" stroke-width="1.2"/><circle cx="22.5" cy="12.5" r="3" fill="#fff"/><rect x="1" y="17" width="20" height="6" rx="3" fill="#fff"/></svg>',
    pehely: '<svg viewBox="0 0 20 20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M10 1v18M2.2 5.5l15.6 9M2.2 14.5l15.6-9"/><path d="M7.5 2.8 10 5l2.5-2.2M7.5 17.2 10 15l2.5 2.2" stroke-width="1.5"/></svg>',
    mandarin: '<svg viewBox="0 0 26 26"><circle cx="13" cy="15" r="10" fill="#F28C28"/><circle cx="9.5" cy="11.5" r="2.6" fill="#FFB866"/><path d="M13 6c1-3 4-4 7-3-1 3-4 4-7 3z" fill="#3E9B4F"/><path d="M13 6V4.5" stroke="#5B3A1E" stroke-width="1.4" stroke-linecap="round"/></svg>',
    dio: '<svg viewBox="0 0 26 26"><ellipse cx="13" cy="13.5" rx="9.5" ry="10.5" fill="#B07A45"/><path d="M13 3.5v20" stroke="#6E4A24" stroke-width="1.4"/><path d="M6 9c2 1 3 3 2 5M7 17c2-1 3 0 4 2M20 9c-2 1-3 3-2 5M19 17c-2-1-3 0-4 2" fill="none" stroke="#7E5530" stroke-width="1.2" stroke-linecap="round"/></svg>',
    mogyoro: '<svg viewBox="0 0 26 26"><path d="M13 3c6 0 9 6 9 11a9 9 0 0 1-18 0c0-5 3-11 9-11z" fill="#9C5F2E"/><path d="M5.2 11c2-2.5 4.6-3.6 7.8-3.6s5.8 1.1 7.8 3.6C19 6 16.5 3 13 3S7 6 5.2 11z" fill="#E2BE86"/><path d="M13 2v2" stroke="#5B3A1E" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="9" cy="16" rx="1.6" ry="3" fill="#B8783F"/></svg>',
    virgacs: '<svg viewBox="0 0 26 26" fill="none" stroke-linecap="round"><g stroke="#C9A227" stroke-width="2.2"><path d="M13 25 13 2M13 25 7 3M13 25 19 3M13 25 3.5 7M13 25 22.5 7"/><path d="M10 10 7.5 8M16 10l2.5-2M11.5 6 10 4.5M14.5 6 16 4.5"/></g><path d="M8.5 17.5h9" stroke="#D7263D" stroke-width="3"/><path d="M13 17.5c-3-3-6-2-5 0s4 1 5 0c1 1 4 2 5 0s-2-3-5 0z" fill="#D7263D"/><path d="M13 17.5 10.5 22M13 17.5l2.5 4.5" stroke="#D7263D" stroke-width="1.6"/></svg>'
  };
  var MK_TARGY = { "virgács": "virgacs", "mandarin": "mandarin", "dió": "dio", "mogyoró": "mogyoro" };

  function mikulasEffekt(card, animate) {
    var title = card.querySelector(".family-title");
    if (title && !title.querySelector(".mk-sapka")) {
      var sapka = document.createElement("span");
      sapka.className = "mk-sapka"; sapka.setAttribute("aria-hidden", "true");
      sapka.innerHTML = MK_SVG.sapka;
      title.insertBefore(sapka, title.firstChild);
    }
    if (!animate) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* A kártya a következő képkockában kerül a helyére, addig nincs mérete */
    requestAnimationFrame(function () {
      var reteg = document.createElement("div");
      reteg.className = "mk-reteg"; reteg.setAttribute("aria-hidden", "true");
      var h = card.offsetHeight;
      for (var i = 0; i < 16; i++) {
        var p = document.createElement("span");
        p.className = "mk-pehely"; p.innerHTML = MK_SVG.pehely;
        p.style.left = (4 + Math.random() * 92) + "%";
        p.style.setProperty("--meret", (8 + Math.random() * 7).toFixed(1) + "px");
        p.style.setProperty("--kesik", (Math.random() * 1.1).toFixed(2) + "s");
        p.style.setProperty("--ido", (1.8 + Math.random() * 1.2).toFixed(2) + "s");
        p.style.setProperty("--sodr", (Math.random() * 36 - 18).toFixed(0) + "px");
        p.style.setProperty("--h", (h + 6) + "px");
        reteg.appendChild(p);
      }
      var szavak = card.querySelectorAll(".family-words span");
      Array.prototype.forEach.call(szavak, function (s, i) {
        var nev = MK_TARGY[s.textContent.trim().toLowerCase()];
        if (!nev) return;
        var t = document.createElement("span");
        t.className = "mk-targy"; t.innerHTML = MK_SVG[nev];
        var y = s.offsetTop - 26 - 1;
        t.style.left = (s.offsetLeft + s.offsetWidth / 2) + "px";
        t.style.top = y + "px";
        t.style.setProperty("--innen", -(y + 60) + "px");
        t.style.setProperty("--kesik", (0.15 + i * 0.14).toFixed(2) + "s");
        reteg.appendChild(t);
      });
      card.appendChild(reteg);
      setTimeout(function () { if (reteg.parentNode) reteg.parentNode.removeChild(reteg); }, 4200);
    });
  }
  /* Adventi koszorú (rsz-089, dec. 20., advent 4. vasárnapja): minden megfejtett csoportnál meggyullad
     egy gyertya, és ég, amíg a játékos az oldalon van. A gyertyákon nincs felirat, hogy ne árulja el
     a feladvány adventi csoportját. A rész csak ennél a feladványnál jelenik meg. */
  var ADVENT_ID = "rsz-089";
  var ADVENT_AG = '<svg class="adv-ag" viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M8 22C40 8 90 30 150 18s110 8 142 0" fill="none" stroke="#2F6B3A" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M14 20c18-6 30-2 44 2M70 26c14-8 30-8 44-4M124 20c16-6 30-4 46 0M186 24c14-6 30-8 46-4M240 18c16-4 30-2 44 2" fill="none" stroke="#4E9A5C" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="46" cy="24" r="3.6" fill="#D7263D"/><circle cx="104" cy="16" r="3.2" fill="#D7263D"/><circle cx="196" cy="25" r="3.6" fill="#D7263D"/><circle cx="256" cy="15" r="3.2" fill="#D7263D"/>' +
    '</svg>';
  function adventKoszoru(newlySolved) {
    if (!puzzle || String(puzzle.id) !== ADVENT_ID || !$("families")) return;
    var box = $("advent");
    if (!box) {
      box = document.createElement("div");
      box.id = "advent"; box.className = "advent"; box.setAttribute("role", "img");
      var gy = [0, 1, 2, 3].map(function (i) {
        return '<span class="adv-gyertya" data-i="' + i + '"><i class="adv-feny"></i><i class="adv-lang"></i></span>';
      }).join("");
      box.innerHTML = '<div class="adv-sor">' + gy + "</div>" + ADVENT_AG;
      $("families").parentNode.insertBefore(box, $("families"));
    }
    var n = state.solved.length;
    box.setAttribute("aria-label", "Adventi koszorú: " + n + " gyertya ég a négyből");
    Array.prototype.forEach.call(box.querySelectorAll(".adv-gyertya"), function (g, i) {
      var eg = i < n;
      g.classList.toggle("eg", eg);
      /* Az épp most megfejtett csoport gyertyája gyulladási animációval kap lángot */
      if (eg && i === n - 1 && newlySolved > -1 && !g.classList.contains("most")) {
        g.classList.add("most");
        setTimeout(function () { g.classList.remove("most"); }, 1200);
      }
    });
  }
  /* Újévi tűzijáték (rsz-100, 2027. jan. 1.): ha a játékos megfejti a feladványt, néhány
     másodpercig tűzijáték pukkan a tábla fölött a négy szintszínnel. Csökkentett mozgásnál
     elmarad. A rész csak ennél a feladványnál fut. */
  var TUZIJATEK_ID = "rsz-100";
  function tuzijatek() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas");
    cv.className = "tuzijatek"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d");
    if (!ctx) { cv.remove(); return; }
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0;
    function meret() { W = window.innerWidth; H = window.innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    meret(); window.addEventListener("resize", meret);
    var sotet = document.documentElement.dataset.theme === "dark";
    var SZINEK = ["#7DDE92", "#2EBFA5", "#2B76C6", "#4E4187"];
    var raketak = [], szikrak = [], kilott = 0, OSSZES = 9, kezd = performance.now(), utolso = kezd;
    function kilo() {
      raketak.push({ x: W * (0.18 + Math.random() * 0.64), y: H, vx: (Math.random() - 0.5) * 60,
        vy: -(H * 0.95 + Math.random() * H * 0.35), cel: H * (0.14 + Math.random() * 0.3),
        szin: SZINEK[kilott % 4] });
      kilott++;
    }
    function robban(r) {
      var n = 46 + Math.floor(Math.random() * 18);
      for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2 + Math.random() * 0.2, v = 90 + Math.random() * 150;
        szikrak.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, elet: 1,
          szin: sotet && Math.random() < 0.22 ? "#FFFFFF" : r.szin, m: 2.2 + Math.random() * 1.8 });
      }
    }
    function lep(most) {
      var dt = Math.min(0.05, (most - utolso) / 1000); utolso = most;
      var t = most - kezd;
      while (kilott < OSSZES && t > kilott * 420) kilo();
      ctx.clearRect(0, 0, W, H);
      raketak = raketak.filter(function (r) {
        r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 260 * dt;
        ctx.fillStyle = r.szin; ctx.beginPath(); ctx.arc(r.x, r.y, 3, 0, 7); ctx.fill();
        if (r.y <= r.cel || r.vy >= 0) { robban(r); return false; }
        return true;
      });
      szikrak = szikrak.filter(function (p) {
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 110 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.elet -= dt * 0.7;
        if (p.elet <= 0) return false;
        ctx.globalAlpha = Math.min(1, p.elet * 1.4);
        ctx.fillStyle = p.szin; ctx.beginPath(); ctx.arc(p.x, p.y, p.m, 0, 7); ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;
      if (kilott < OSSZES || raketak.length || szikrak.length) requestAnimationFrame(lep);
      else { window.removeEventListener("resize", meret); cv.remove(); }
    }
    requestAnimationFrame(lep);
  }
  function familyCard(group, animate) {
    var card = document.createElement("section");
    card.className = "family" + (animate ? " animate" : "");
    card.dataset.level = group.level;
    card.setAttribute("aria-label", group.level + ". szint: " + group.title);
    var pips = [1, 2, 3, 4].map(function (n) { return '<i class="pip' + (n <= group.level ? " on" : "") + '"></i>'; }).join("");
    card.innerHTML =
      '<div class="family-head"><h2 class="family-title">' + esc(group.title) + '</h2><span class="pips" aria-hidden="true">' + pips + '</span></div>' +
      '<div class="tree" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<p class="family-words">' + group.words.map(function (w) { return '<span style="--betuk:' + Array.from(w).length + '">' + esc(w) + "</span>"; }).join("") + "</p>" +
      (group.note ? '<p class="family-note">' + esc(group.note) + "</p>" : "");
    /* Mikulás napja (rsz-075): sapka a csoport címén; az animáció csak akkor fut, ha a játékos fejtette meg. */
    if (puzzle && String(puzzle.id) === "rsz-075" && group.level === 1) {
      mikulasEffekt(card, animate && state && state.solved.indexOf(puzzle.groups.indexOf(group)) > -1);
    }
    return card;
  }
  function render(newlySolved) {
    var fam = $("families");
    fam.innerHTML = "";
    state.solved.forEach(function (i) { fam.appendChild(familyCard(puzzle.groups[i], i === newlySolved)); });
    if (state.status === "lost") {
      puzzle.groups.forEach(function (g, i) { if (state.solved.indexOf(i) === -1) fam.appendChild(familyCard(g, true)); });
    }
    adventKoszoru(newlySolved);
    var solvedWords = [];
    state.solved.forEach(function (i) { solvedWords = solvedWords.concat(puzzle.groups[i].words); });
    var grid = $("grid");
    grid.innerHTML = "";
    if (state.status === "playing") {
      state.order.filter(function (w) { return solvedWords.indexOf(w) === -1; }).forEach(function (word) {
        var b = document.createElement("button");
        var len = Array.from(word).length;
        var reszek = TORES[word];
        b.type = "button"; b.className = "tile";
        /* Jelölt törésnél csak a jelölt helyen törhet (<wbr>), nem bárhol. */
        if (reszek) b.innerHTML = reszek.map(esc).join("<wbr>"); else b.textContent = word;
        b.dataset.word = word; b.dataset.meret = len <= 8 ? "s" : len <= 9 ? "m" : len <= 12 ? "l" : "xl";
        /* Betűk egy sorban: 10-ig egy sor, fölötte két sor (jelölt törésnél a leghosszabb rész). A CSS ebből számolja a betűméretet. */
        /* Több szóból álló kártyánál (pl. „Családi fotó”) a szóköznél törik, így a leghosszabb szó számít. */
        var szavai = word.indexOf(" ") > -1 ? word.split(" ") : null;
        var sorban = len <= 10 ? len : reszek ? Math.max.apply(null, reszek.map(function (r) { return Array.from(r).length; }))
          : szavai ? Math.max.apply(null, szavai.map(function (r) { return Array.from(r).length; })) : Math.ceil(len / 2);
        b.style.setProperty("--betuk", sorban);
        b.setAttribute("aria-pressed", selected.indexOf(word) > -1 ? "true" : "false");
        b.addEventListener("click", function () { toggle(word, b); });
        grid.appendChild(b);
      });
    }
    var left = MAX_MISTAKES - state.mistakes;
    $("lives").innerHTML = Array.apply(null, { length: MAX_MISTAKES }).map(function (_, i) { return '<i class="life' + (i >= left ? " used" : "") + '"></i>'; }).join("");
    $("lives").setAttribute("aria-label", left + " tévedés van hátra");
    var over = state.status !== "playing";
    $("status").hidden = over; $("controls").hidden = over; $("end").hidden = !over;
    if (over) {
      $("end-text").textContent = state.status === "won"
        ? (state.mistakes === 0 ? "Megfejtetted, hiba nélkül!" : "Megfejtetted, " + state.mistakes + " tévedéssel.")
        : "Most nem jött össze. Fent látod a megoldást.";
    }
    tovabbFrissit();
    updateButtons();
  }
  function updateButtons() {
    $("btn-submit").disabled = selected.length !== 4;
    $("btn-deselect").disabled = selected.length === 0;
    /* A kijelölés sorszáma (1–4) a korongon, és jelzés a rácsnak, ha megvan a négy. A CSS ebből animál. */
    Array.prototype.forEach.call(document.querySelectorAll("#grid .tile"), function (t) {
      var i = selected.indexOf(t.dataset.word);
      if (i > -1) t.dataset.n = i + 1; else delete t.dataset.n;
    });
    $("grid").classList.toggle("negy", selected.length === 4);
    if (window.rszKotes) window.rszKotes();
  }

  /* ---------- játék ---------- */
  function toggle(word, button) {
    if (state.status !== "playing") return;
    markStart();
    releaseToast();
    var idx = selected.indexOf(word);
    if (idx > -1) {
      selected.splice(idx, 1); hang("vissza");
      button.classList.remove("le"); void button.offsetWidth; button.classList.add("le");
      setTimeout(function () { button.classList.remove("le"); }, 320);
    }
    else {
      if (selected.length >= 4) { hang("tele"); toast("Egyszerre négy szót jelölhetsz ki."); return; }
      selected.push(word);
      hang("valaszt", selected.length);
    }
    button.setAttribute("aria-pressed", selected.indexOf(word) > -1 ? "true" : "false");
    updateButtons();
  }
  function submit() {
    if (selected.length !== 4 || state.status !== "playing") return;
    releaseToast();
    var key = selected.slice().sort().join("|");
    if (state.guesses.indexOf(key) > -1) { hang("mar-volt"); toast("Ezt a négyest már kipróbáltad."); return; }
    state.guesses.push(key);
    var hit = -1;
    puzzle.groups.forEach(function (g, i) {
      if (hit === -1 && state.solved.indexOf(i) === -1 && g.words.every(function (w) { return selected.indexOf(w) > -1; })) hit = i;
    });
    if (hit > -1) {
      state.solved.push(hit); selected = [];
      gameEvent("group_found", { level: puzzle.groups[hit].level, mistakes: state.mistakes });
      hang("talalat", puzzle.groups[hit].level);
      if (state.solved.length === puzzle.groups.length) setTimeout(function () { hang("gyozelem"); }, 650);
      if (state.solved.length === puzzle.groups.length) finish(true);
      save(); render(hit); toast("Megvan: " + puzzle.groups[hit].title);
      return;
    }
    var near = puzzle.groups.some(function (g, i) {
      return state.solved.indexOf(i) === -1 && g.words.filter(function (w) { return selected.indexOf(w) > -1; }).length === 3;
    });
    state.mistakes++;
    gameEvent("mistake", { mistakes: state.mistakes });
    if (near) gameEvent("one_away", { mistakes: state.mistakes });
    Array.prototype.forEach.call(document.querySelectorAll('.tile[aria-pressed="true"]'), function (t) {
      t.classList.remove("shake"); void t.offsetWidth; t.classList.add("shake");
    });
    if (state.mistakes >= MAX_MISTAKES) {
      hang("vereseg");
      selected = []; finish(false); save();
      setTimeout(function () { render(-1); }, 350);
      toast("Elfogytak a tévedések.");
      return;
    }
    save();
    var left = MAX_MISTAKES - state.mistakes;
    Array.prototype.forEach.call($("lives").querySelectorAll(".life"), function (l, i) { l.classList.toggle("used", i >= left); });
    hang(near ? "majdnem" : "hiba");
    if (near) toast("Közel jársz: három szó egy csoportba tartozik.", true);
    else toast("Ez a négy szó nem tartozik össze.");
  }
  function finish(won) {
    state.status = won ? "won" : "lost";
    if (won) {
      var result = { mistakes: state.mistakes };
      if (state.startedAt) result.duration = Math.round((Date.now() - state.startedAt) / 1000);
      gameEvent("game_success", result);
    }
    else gameEvent("game_fail", { solved: state.solved.length });
    if (archive) store.archivDone[puzzle.id] = JSON.parse(JSON.stringify(state));
    if (countsForStats && !isPreview) {
      var s = store.stats;
      s.played++;
      /* Sorozat: az előző feladványt (a dátum szerinti sorrendben) is megfejtetted-e.
         Újra megjelenített (tartalék) feladvány nem növeli és nem is nullázza. */
      if (won) {
        s.wins++; s.dist[state.mistakes]++;
        if (!onFallback) {
          s.streak = prevPuzzleId !== null && s.lastWonId === prevPuzzleId ? s.streak + 1 : 1;
          s.best = Math.max(s.best, s.streak);
          s.lastWonId = puzzle.id;
        }
      } else {
        s.lost++;
        if (!onFallback) s.streak = 0;
      }
    }
    maiKer();
    /* Újév napján a tűzijáték előbb látszódjon, csak utána jön az eredményablak */
    var ujevi = won && puzzle && String(puzzle.id) === TUZIJATEK_ID;
    if (ujevi) setTimeout(tuzijatek, 600);
    setTimeout(function () { openDialog(true); }, ujevi ? 4300 : 1100);
  }

  /* ---------- szövegek ---------- */
  function nextText() {
    if (archive) return "";
    if (!nextPuzzle) return "A következő feladvány hamarosan érkezik.";
    if (nextPuzzle.start === iso(addDays(parseDate(today), 1))) {
      var t = budapestParts();
      var mins = Math.max(1, 1440 - (+t.hour * 60 + +t.minute));
      var h = Math.floor(mins / 60), m = mins % 60;
      var left = h ? "még " + h + " óra " + m + " perc" : "még " + m + " perc";
      return "Új feladvány éjfélkor, magyar idő szerint (" + left + ").";
    }
    return "Következő feladvány: " + longDay(parseDate(nextPuzzle.start)).toLowerCase() + ".";
  }

  /* ---------- eredmény / statisztika ---------- */
  /* Ugyanaz az ablak, két nézet:
       openDialog(true)  – aznapi: hol állsz a mai mezőnyben (az „Eredmény
                           megtekintése" gombra, a kör végén)
       openDialog(false) – all time: az összesített teljesítményed (a fejléc
                           oszlopdiagram-ikonjára)
     Az aznapi nézet szerveradatot kér. Ha az nem érkezik meg, az ablak
     ugyanúgy megnyílik, csak az összevetés helyén egy halk sor áll. */
  var ZOLD_HATAR = 50;
  var maiAllas = null, maiKeres = null, maiKesz = false;
  var atlagAllas = null, atlagKeres = null, nezet = false;

  function sav(cimke, ertek, max, sajat, jel) {
    var w = Math.max(8, (ertek / Math.max(1, max)) * 100);
    return '<div class="dist-row"><span>' + cimke + '</span><div class="bar' + (sajat ? " current" : "") +
      '"><span style="width:' + w + '%">' + ertek + (jel || "") + "</span></div></div>";
  }
  function halkBlokk(fo, alatt) {
    return '<div class="osszevetes halk"><p class="osszevetes-fo">' + fo + "</p>" +
      (alatt ? '<p class="osszevetes-alatt">' + alatt + "</p>" : "") + "</div>";
  }
  /* A szerver csak arányt ad vissza, darabszámot soha. */
  function osszevetesHtml() {
    if (!maiKesz) return halkBlokk("Egy pillanat, nézzük a mai mezőnyt.", "");
    if (maiAllas === null) {
      return halkBlokk("Az összevetés most nem érhető el.",
        "A hálózat vagy a szerver nem válaszolt. Az eredményed ettől megvan, és megmaradt — nézd meg később újra.");
    }
    if (!maiAllas.eleg) {
      return halkBlokk("Ma még kevesen játszottak.",
        "Amíg nincs elég eredmény, nem mutatunk összehasonlítást, mert félrevezető lenne. " +
        "Nézz vissza később, és itt lesz.");
    }
    if (state.status !== "won") {
      return '<div class="osszevetes"><p class="osszevetes-fo">A mai feladvány fogós: a játszók <strong>' +
        maiAllas.bukas_szazalek + "%</strong>-ának nem sikerült.</p></div>";
    }
    var p = maiAllas.szazalek;
    return '<div class="osszevetes' + (p >= ZOLD_HATAR ? " jo" : "") +
      '"><p class="osszevetes-fo">Jobb vagy, mint a ma játszók <strong>' + p + "%</strong>-a.</p>" +
      '<p class="osszevetes-alatt">Ők több hibával oldották meg, vagy nem tudták megfejteni. ' +
      "Az arány a nap során még változhat.</p></div>";
  }
  function maiMegoszlasHtml() {
    var m = maiAllas.megoszlas, h = state.status === "won" ? state.mistakes : -1;
    var max = Math.max(m.h0, m.h1, m.h2, m.h3, m.bukas);
    return sav("Hiba nélkül", m.h0, max, h === 0, "%") + sav("1 tévedéssel", m.h1, max, h === 1, "%") +
      sav("2 tévedéssel", m.h2, max, h === 2, "%") + sav("3 tévedéssel", m.h3, max, h === 3, "%") +
      sav("Nem sikerült", m.bukas, max, h === -1, "%");
  }

  function maiKer() {
    if (maiKeres || !window.RSZStat || !countsForStats || isPreview || state.status === "playing") return;
    maiKeres = window.RSZStat.bekuldes(String(puzzle.id), state.mistakes, state.status === "won",
      state.startedAt ? Math.round((Date.now() - state.startedAt) / 1000) : null)
      .then(function (v) { maiAllas = v; maiKesz = true; frissit(true); return v; })
      .catch(function () { maiKesz = true; frissit(true); });
  }
  function atlagKer() {
    if (atlagKeres || !window.RSZStat) return;
    atlagKeres = window.RSZStat.atlag()
      .then(function (v) { atlagAllas = v; frissit(false); return v; })
      .catch(function () {});
  }
  function frissit(melyik) { if (nezet === melyik && $("dialog").open) rajzol(); }

  /* ---------- beállítások (mentés kikapcsolása, törlés) ---------- */
  var torlesKerdes = false;
  function beallitasHtml() {
    if (!window.RSZStat) return "";
    return '<div class="beallitas-sor"><label><input type="checkbox" id="mentes-kapcsolo"' +
      (window.RSZStat.mentes() ? " checked" : "") + "> Eredmények mentése a szerverre</label>" +
      '<button type="button" id="adat-torles">' +
      (torlesKerdes ? "Biztos? Igen, törlöm" : "Adataim törlése") + "</button></div>" +
      '<p class="beallitas-uzenet" id="beallitas-uzenet" hidden></p>';
  }
  function beallitasKotes() {
    var k = $("mentes-kapcsolo"), t = $("adat-torles");
    if (k) k.addEventListener("change", function () {
      window.RSZStat.mentesAllit(this.checked);
      uzenet(this.checked
        ? "Mostantól mentjük az eredményeidet."
        : "Mostantól nem mentünk semmit. Az összevetést továbbra is látod.");
    });
    if (t) t.addEventListener("click", function () {
      if (!torlesKerdes) { torlesKerdes = true; rajzol(); return; }
      torlesKerdes = false;
      this.disabled = true;
      window.RSZStat.torles().then(function (v) {
        rajzol();
        uzenet(v
          ? "Törölve. A szerveren nem maradt rólad semmi, és a mentést kikapcsoltuk. A böngésződben lévő statisztikád megmaradt."
          : "A törlés most nem sikerült, próbáld újra később.");
      });
    });
  }
  function uzenet(szoveg) {
    var e = $("beallitas-uzenet");
    if (e) { e.textContent = szoveg; e.hidden = false; }
  }

  /* ---------- a két nézet ---------- */
  function rajzolAznapi() {
    var won = state.status === "won";
    $("modal-title").textContent = won ? "Megfejtetted!" : "Most nem jött össze";
    $("modal-sub").textContent = won
      ? (state.mistakes === 0 ? "Hiba nélkül, szép munka." : state.mistakes + " tévedéssel.")
      : "Nézd meg fent a megoldást.";
    $("modal-szakasz").hidden = false;
    $("modal-osszevetes").innerHTML = osszevetesHtml();
    var s = store.stats;
    var arany = s.played ? Math.round((s.wins / s.played) * 100) : 0;
    $("modal-stats").className = "stats harom";
    $("modal-stats").innerHTML =
      '<div><div class="stat-num">' + arany + '%</div><div class="stat-label">Nyerési arány</div></div>' +
      '<div><div class="stat-num">' + s.streak + '</div><div class="stat-label">Sorozat</div></div>' +
      '<div><div class="stat-num">' + s.best + '</div><div class="stat-label">Legjobb sorozat</div></div>';
    $("modal-globalis").hidden = true;
    var van = maiAllas && maiAllas.eleg;
    $("modal-dist-title").className = "megoszlas-cimke";
    $("modal-dist-title").textContent = "A mai eredmények megoszlása";
    $("modal-dist-title").hidden = !van;
    $("modal-dist").innerHTML = van ? maiMegoszlasHtml() : "";
    $("modal-beallitas").innerHTML = "";
    $("modal-note").textContent = nextText();
    $("btn-share").hidden = false;
    if ($("modal-cta")) $("modal-cta").hidden = false;
  }

  function rajzolAllTime() {
    var s = store.stats, over = state.status !== "playing";
    $("modal-title").textContent = "Statisztika";
    $("modal-sub").textContent = s.played
      ? "Így állsz eddig."
      : "Még nincs lejátszott feladványod. Fejtsd meg az elsőt, és itt látod majd az eredményeidet.";
    $("modal-szakasz").hidden = true;
    $("modal-osszevetes").innerHTML = "";
    var rate = s.played ? Math.round((s.wins / s.played) * 100) : 0;
    var cells = [[s.played, "Lejátszva"], [rate + "%", "Nyerési arány"], [s.streak, "Sorozat"], [s.best, "Legjobb sorozat"]];
    $("modal-stats").className = "stats";
    $("modal-stats").innerHTML = cells.map(function (c) {
      return '<div><div class="stat-num">' + c[0] + '</div><div class="stat-label">' + c[1] + "</div></div>";
    }).join("");
    /* Az átlagsor csak akkor jelenik meg, ha a játékosnak már van öt lejátszott
       köre, és a szerveren is van elég minősülő játékos. */
    var mutat = s.played >= 5 && atlagAllas && atlagAllas.eleg;
    $("modal-globalis").hidden = !mutat;
    if (mutat) {
      $("modal-globalis").innerHTML = "A nyerési arányod <b>" + rate +
        "%</b> — a rendszeres játékosok átlaga <b>" + atlagAllas.atlag + "%</b>.";
    }
    var rows = [["Hiba nélkül", s.dist[0], 0], ["1 tévedéssel", s.dist[1], 1], ["2 tévedéssel", s.dist[2], 2],
                ["3 tévedéssel", s.dist[3], 3], ["Nem sikerült", s.lost, -1]];
    var max = Math.max.apply(null, [1].concat(rows.map(function (r) { return r[1]; })));
    $("modal-dist-title").className = "dist-title";
    $("modal-dist-title").textContent = "Megfejtések tévedések szerint";
    $("modal-dist-title").hidden = false;
    $("modal-dist").innerHTML = rows.map(function (r) {
      var cur = countsForStats && !isPreview && over &&
        ((r[2] === -1 && state.status === "lost") || (state.status === "won" && state.mistakes === r[2]));
      return sav(r[0], r[1], max, cur, "");
    }).join("");
    var note = "";
    if (archive) note = "Az archív játék nem számít bele a statisztikába. ";
    else if (testMode) note = "Ez teszt kör volt, az eredménye nem került a statisztikába. ";
    $("modal-note").textContent = note + nextText();
    $("modal-beallitas").innerHTML = beallitasHtml();
    beallitasKotes();
    $("btn-share").hidden = !over;
    if ($("modal-cta")) $("modal-cta").hidden = !over;
  }

  function rajzol() {
    if (nezet && countsForStats && !isPreview && state.status !== "playing") rajzolAznapi();
    else rajzolAllTime();
  }

  function openDialog(asResult) {
    nezet = !!asResult;
    if (nezet) maiKer(); else atlagKer();
    rajzol();
    tovabbFrissit();
    $("modal-toast").textContent = "";
    var dlg = $("dialog");
    if (!dlg.open) dlg.showModal();
  }

  /* ---------- megosztás ----------
     Az „Eredmény megosztása” gomb egy saját ablakot nyit: közösségi oldalak, üzenetküldők,
     e-mail, a telefon saját megosztója (ha van), és a kimásolható szöveg, ami előre látszik.
     A szövegben a dátum a feladványé (start), nem a mai nap, így mindenki ugyanazt osztja meg.
     A link a legutolsó sor, különben egyes üzenetküldők nem mutatnak előnézetet.
     Az utm_source csatornánként más (whatsapp, facebook…), így a GA4-ben látszik, honnan jöttek.
     Archív feladványnál a link magára a feladványra mutat. */
  var ERINTOS = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  /* forras nélkül tiszta link (a kimásolt szövegbe, amit a játékos lát is) */
  function megosztasLink(forras) {
    var ut = archive ? "rokonszavak.hu/feladvany/" + puzzle.id + "/" : "rokonszavak.hu";
    if (!forras) return ut;
    return (archive ? ut : ut + "/") + "?utm_source=" + forras + "&utm_medium=social";
  }
  function shareLines() {
    var d = parseDate(puzzle.start);
    var result = state.status !== "won" ? "Ez most nem sikerült"
      : state.mistakes === 0 ? "Hibátlanul megoldva ✨" : "Megoldva " + state.mistakes + " hibával";
    return [
      "Rokonszavak – " + d.getFullYear() + ". " + formatDay(d),
      result,
      "",
      "Magyar szójáték: 16 szó, 4 rejtett csoport – öt perc agytorna."
    ];
  }
  function shareText(forras) {
    return shareLines().concat("Megoldod te is? " + megosztasLink(forras)).join("\n");
  }
  var E = encodeURIComponent;
  /* Az alkalmazások ikonjai: Simple Icons (simpleicons.org, CC0 licenc), a márkák hivatalos jeleinek
     egyszínű változata. Az e-mail és az „Egyéb” saját, általános ikon. */
  var IKON = {"messenger": "M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13", "whatsapp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "viber": "M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817.57 12.933.488 18.776 6.12 20.36h.003l-.004 2.416s-.037.977.61 1.177c.777.242 1.234-.5 1.98-1.302.407-.44.972-1.084 1.397-1.58 3.85.326 6.812-.416 7.15-.525.776-.252 5.176-.816 5.892-6.657.74-6.02-.36-9.83-2.34-11.546-.596-.55-3.006-2.3-8.375-2.323 0 0-.395-.025-1.037-.017zm.058 1.693c.545-.004.88.017.88.017 4.542.02 6.717 1.388 7.222 1.846 1.675 1.435 2.53 4.868 1.906 9.897v.002c-.604 4.878-4.174 5.184-4.832 5.395-.28.09-2.882.737-6.153.524 0 0-2.436 2.94-3.197 3.704-.12.12-.26.167-.352.144-.13-.033-.166-.188-.165-.414l.02-4.018c-4.762-1.32-4.485-6.292-4.43-8.895.054-2.604.543-4.738 1.996-6.173 1.96-1.773 5.474-2.018 7.11-2.03zm.38 2.602c-.167 0-.303.135-.304.302 0 .167.133.303.3.305 1.624.01 2.946.537 4.028 1.592 1.073 1.046 1.62 2.468 1.633 4.334.002.167.14.3.307.3.166-.002.3-.138.3-.304-.014-1.984-.618-3.596-1.816-4.764-1.19-1.16-2.692-1.753-4.447-1.765zm-3.96.695c-.19-.032-.4.005-.616.117l-.01.002c-.43.247-.816.562-1.146.932-.002.004-.006.004-.008.008-.267.323-.42.638-.46.948-.008.046-.01.093-.007.14 0 .136.022.27.065.4l.013.01c.135.48.473 1.276 1.205 2.604.42.768.903 1.5 1.446 2.186.27.344.56.673.87.984l.132.132c.31.308.64.6.984.87.686.543 1.418 1.027 2.186 1.447 1.328.733 2.126 1.07 2.604 1.206l.01.014c.13.042.265.064.402.063.046.002.092 0 .138-.008.31-.036.627-.19.948-.46.004 0 .003-.002.008-.005.37-.33.683-.72.93-1.148l.003-.01c.225-.432.15-.842-.18-1.12-.004 0-.698-.58-1.037-.83-.36-.255-.73-.492-1.113-.71-.51-.285-1.032-.106-1.248.174l-.447.564c-.23.283-.657.246-.657.246-3.12-.796-3.955-3.955-3.955-3.955s-.037-.426.248-.656l.563-.448c.277-.215.456-.737.17-1.248-.217-.383-.454-.756-.71-1.115-.25-.34-.826-1.033-.83-1.035-.137-.165-.31-.265-.502-.297zm4.49.88c-.158.002-.29.124-.3.282-.01.167.115.312.282.324 1.16.085 2.017.466 2.645 1.15.63.688.93 1.524.906 2.57-.002.168.13.306.3.31.166.003.305-.13.31-.297.025-1.175-.334-2.193-1.067-2.994-.74-.81-1.777-1.253-3.05-1.346h-.024zm.463 1.63c-.16.002-.29.127-.3.287-.008.167.12.31.288.32.523.028.875.175 1.113.422.24.245.388.62.416 1.164.01.167.15.295.318.287.167-.008.295-.15.287-.317-.03-.644-.215-1.178-.58-1.557-.367-.378-.893-.574-1.52-.607h-.018z", "facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "x": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z", "telegram": "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"};
  function ikonSvg(nev, szin) {
    if (nev === "email") return '<svg class="megoszt-ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 7 8.5-7" stroke-linecap="round"/></svg>';
    if (nev === "egyeb") return '<svg class="megoszt-ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="5.5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="18.5" r="2.8"/><path d="M8.5 10.7l7-3.9M8.5 13.3l7 3.9"/></svg>';
    return '<svg class="megoszt-ikon" viewBox="0 0 24 24" fill="' + szin + '" aria-hidden="true"><path d="' + IKON[nev] + '"/></svg>';
  }
  /* [azonosító, felirat, ikon színe, link készítője, csak telefonon (alkalmazást nyit)] */
  var CSATORNAK = [
    ["messenger", "Messenger", "#0866FF", function () { return "fb-messenger://share/?link=" + E("https://" + megosztasLink("messenger")); }, true],
    ["whatsapp", "WhatsApp", "#25D366", function () { return "https://wa.me/?text=" + E(shareText("whatsapp")); }],
    ["viber", "Viber", "#7360F2", function () { return "viber://forward?text=" + E(shareText("viber")); }, true],
    ["facebook", "Facebook", "#0866FF", function () { return "https://www.facebook.com/sharer/sharer.php?u=" + E("https://" + megosztasLink("facebook")); }],
    ["x", "X (Twitter)", "currentColor", function () { return "https://x.com/intent/post?text=" + E(shareText("x")); }],
    ["telegram", "Telegram", "#26A5E4", function () {
      return "https://t.me/share/url?url=" + E("https://" + megosztasLink("telegram")) + "&text=" + E(shareLines().join("\n") + "\nMegoldod te is?");
    }],
    ["email", "E-mail", "", function () {
      return "mailto:?subject=" + E("Rokonszavak – megoldod te is?") + "&body=" + E(shareText("email"));
    }]
  ];
  /* Ha az alkalmazás nincs telepítve, a telefon csendben nem csinál semmit. Ilyenkor
     (ha másfél másodperc múlva is itt vagyunk) szólunk, hogy másolja ki a szöveget. */
  function appFigyel(nev) {
    var elment = false;
    var jel = function () { elment = true; };
    window.addEventListener("blur", jel, { once: true });
    document.addEventListener("visibilitychange", jel, { once: true });
    setTimeout(function () {
      window.removeEventListener("blur", jel);
      document.removeEventListener("visibilitychange", jel);
      if (!elment && !document.hidden) {
        $("megosztas-toast").textContent = "Nem nyílt meg a " + nev + "? Lehet, hogy nincs telepítve. Másold ki lent a szöveget, és illeszd be, ahova szeretnéd.";
      }
    }, 1600);
  }
  function megosztasRajzol() {
    var box = $("megosztas-gombok");
    box.innerHTML = "";
    CSATORNAK.forEach(function (c) {
      if (c[4] && !ERINTOS) return;
      var a = document.createElement("a");
      a.className = "megoszt-gomb"; a.href = c[3]();
      if (/^https:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; }
      a.innerHTML = ikonSvg(c[0], c[2]) + "<span>" + esc(c[1]) + "</span>";
      a.addEventListener("click", function () {
        megosztasMert(c[0]);
        $("megosztas-toast").textContent = "";
        /* A Facebook és a Messenger csak a linket viszi át, a szöveget nem engedik előre kitölteni:
           ezért közben a vágólapra tesszük, egy beillesztéssel ott lehet a posztban/üzenetben. */
        if (c[0] === "facebook" || c[0] === "messenger") vagolapra(function () {
          $("megosztas-toast").textContent = c[0] === "facebook"
            ? "Az eredményt kimásoltuk: illeszd be a poszt szövegébe."
            : "Az eredményt kimásoltuk: illeszd be az üzenetbe.";
        });
        if (c[4]) appFigyel(c[1]);
      });
      box.appendChild(a);
    });
    if (navigator.share) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "megoszt-gomb";
      b.innerHTML = ikonSvg("egyeb") + "<span>Egyéb alkalmazás</span>";
      b.addEventListener("click", function () {
        megosztasMert("native");
        navigator.share({ text: shareText("native") }).catch(function () {});
      });
      box.appendChild(b);
    }
    $("megosztas-szoveg").textContent = shareText();
    $("megosztas-toast").textContent = "";
    $("btn-masolas").textContent = "Szöveg másolása";
  }
  function megosztasMert(mod) {
    track("share_result", { result: state.status === "won" ? "success" : "fail", method: mod });
  }
  function share() {
    megosztasRajzol();
    var dlg = $("dialog-megosztas");
    if (dlg && dlg.showModal) { if (!dlg.open) dlg.showModal(); return; }
    masol();
  }
  function vagolapra(kesz) {
    var text = shareText();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(kesz, function () {});
  }
  function masol() {
    megosztasMert("copy");
    var text = shareText();
    var done = function () {
      if ($("megosztas-toast")) $("megosztas-toast").textContent = "Kimásoltuk! Most már beillesztheted bárhova.";
      if ($("btn-masolas")) $("btn-masolas").textContent = "Kimásolva ✓";
      if ($("modal-toast")) $("modal-toast").textContent = "Kimásoltuk az eredményt, beillesztheted bárhova.";
    };
    var regi = function () {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      ($("dialog-megosztas") && $("dialog-megosztas").open ? $("dialog-megosztas") : document.body).appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove(); done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, regi); return; }
    regi();
  }

  /* ---------- „Még egy kör?” – ajánló az archívumból ----------
     A kör végén (a mai és az archív játéknál is) felajánl egy korábbi feladványt:
     a legfrissebbet, amit a játékos még nem fejezett be. Ha mindet lejátszotta, nem jelenik meg. */
  function befejezett(id) {
    var p = store.progress[id], a = store.archivDone[id];
    return !!a || !!(p && p.status !== "playing");
  }
  function ajanlott() {
    var lista = PUZZLES.filter(function (p) { return p.start < today && p.id !== puzzle.id && !befejezett(p.id); });
    return { kov: lista[lista.length - 1] || null, db: lista.length };
  }
  function ajanloFelirat(p) {
    var d = parseDate(p.start);
    return p.start === iso(addDays(parseDate(today), -1)) ? "Jöhet a tegnapi" : "Jöhet: " + formatDay(d);
  }
  function tovabbFrissit() {
    var over = state.status !== "playing";
    var a = (over && !testMode && !isPreview) ? ajanlott() : { kov: null, db: 0 };
    var van = !!a.kov;
    var link = van ? "/feladvany/" + a.kov.id + "/" : "/archivum/";
    var tegnapi = van && a.kov.start === iso(addDays(parseDate(today), -1));
    var szoveg = van ? (tegnapi ? "Játszd le a tegnapit is" : "Következő: " + formatDay(parseDate(a.kov.start))) : "";
    if (a.db > 1) szoveg += " (még " + a.db + " vár rád)";
    if ($("tovabb")) {
      $("tovabb").hidden = !van;
      if (van) {
        $("tovabb-gomb").href = link;
        $("tovabb-gomb").textContent = ajanloFelirat(a.kov);
        $("tovabb-osszes").textContent = a.db > 1 ? "Mind a " + a.db + " lejátszatlan az archívumban" : "Az archívum";
        if ($("btn-archive")) $("btn-archive").hidden = true;
      }
    }
    if ($("modal-tovabb")) {
      $("modal-tovabb").hidden = !van;
      if (van) { $("modal-tovabb").href = link; $("modal-tovabb-szoveg").textContent = szoveg + " →"; }
    }
  }

  /* ---------- archív: újrajátszás vagy eredmény ---------- */
  function askArchive() {
    var dlg = $("dialog-archiv");
    if (!dlg) return;
    $("archiv-sub").textContent = (store.archivDone[puzzle.id] || store.progress[puzzle.id]).status === "won"
      ? "Ezt a feladványt már megfejtetted." : "Ezt a feladványt már játszottad.";
    dlg.showModal();
  }

  /* ---------- indítás ---------- */
  if ($("puzzle-info")) {
    $("puzzle-info").textContent = longDay(parseDate(puzzle.start));
  }
  if ($("practice-note")) {
    var alreadyDone = state.status !== "playing";
    if (testMode) { $("practice-note").textContent = "Tesztmód: " + puzzle.id + ". Az eredmény nem mentődik."; $("practice-note").hidden = false; }
    else if (isPreview) { $("practice-note").textContent = "Előzetes. A hivatalos indulás: " + formatDay(parseDate(puzzle.start)); $("practice-note").hidden = false; }
    else if (onFallback) {
      $("practice-note").innerHTML = alreadyDone
        ? 'Ma nincs új feladvány, ezt már befejezted. Addig is válogass az <a href="/archivum/">archívumból</a>!'
        : "Ma nincs új feladvány, ezért a legutóbbit mutatjuk. A sorozatodat nem befolyásolja.";
      $("practice-note").hidden = false;
    }
    else if (archive && isLivePuzzle) { $("practice-note").innerHTML = 'Ez a most futó feladvány. A <a href="/">főoldalon</a> játszva számít a statisztikádba.'; $("practice-note").hidden = false; }
    else if (archive) { $("practice-note").textContent = "Archív feladvány. Az eredménye nem számít bele a statisztikádba."; $("practice-note").hidden = false; }
  }
  if ($("btn-archive")) $("btn-archive").hidden = !onFallback;
  if ($("next-info")) {
    if (archive) $("next-info").innerHTML = '<a href="/">A mai feladvány</a> &nbsp; <a href="/archivum/">Archívum</a>';
    else $("next-info").textContent = nextText();
  }
  /* Ha a lap éjfélkor is nyitva van, az új nap feladványára frissít (a haladás el van mentve). */
  if (!archive && !testMode) {
    var checkDay = function () {
      if (document.hidden) return;
      var cur = pickCurrent(budapestToday());
      if (cur && cur !== currentPuzzle) location.reload();
      else if ($("next-info")) $("next-info").textContent = nextText();
    };
    document.addEventListener("visibilitychange", checkDay);
    setInterval(checkDay, 60000);
  }

  $("btn-submit").addEventListener("click", submit);
  $("btn-deselect").addEventListener("click", function () { releaseToast(); selected = []; hang("torles"); render(-1); });
  $("btn-shuffle").addEventListener("click", function () { releaseToast(); state.order = shuffle(state.order); save(); hang("keveres"); render(-1); $("grid").classList.remove("kevert"); void $("grid").offsetWidth; $("grid").classList.add("kevert"); });
  /* A böngészőben már meglévő előzmény egyszeri felküldése, hogy a statisztika
     ne szakadjon meg. Csak a főoldalon fut, csak a statisztikába számító
     köröket küldi (az archívot nem), és semmit nem ír a rokonszavak-v1-be. */
  if (window.RSZStat && countsForStats && !isPreview) {
    var sorok = [];
    Object.keys(store.progress).forEach(function (id) {
      var st = store.progress[id];
      if (!st || st.status === "playing") return;
      /* A most futó feladványt kihagyjuk: azt az élő beküldés viszi fel, és
         csak úgy számít bele a mai mezőnybe. Behúzott sorként nem számítana. */
      if (String(id) === String(puzzle.id)) return;
      var nyert = st.status === "won";
      sorok.push({ feladvany_id: String(id), hibak: nyert ? st.mistakes : 4, megoldva: nyert });
    });
    if (sorok.length) window.RSZStat.behuzas(sorok);
  }

  $("btn-result").addEventListener("click", function () { openDialog(true); });
  if ($("btn-stats")) $("btn-stats").addEventListener("click", function () { openDialog(false); });
  $("btn-share").addEventListener("click", share);
  if ($("btn-masolas")) {
    $("btn-masolas").addEventListener("click", masol);
    $("megosztas-bezar").addEventListener("click", function () { $("dialog-megosztas").close(); });
    $("dialog-megosztas").addEventListener("click", function (e) { if (e.target === $("dialog-megosztas")) $("dialog-megosztas").close(); });
  }
  $("btn-close").addEventListener("click", function () { $("dialog").close(); });
  $("btn-close-2").addEventListener("click", function () { $("dialog").close(); });
  $("dialog").addEventListener("click", function (e) { if (e.target === $("dialog")) $("dialog").close(); });

  if ($("btn-archiv-ujra")) {
    $("btn-archiv-ujra").addEventListener("click", function () {
      $("dialog-archiv").close();
      state = newState(); selected = []; save(); render(-1);
    });
    $("btn-archiv-eredmeny").addEventListener("click", function () {
      $("dialog-archiv").close();
      state = store.archivDone[puzzle.id] || store.progress[puzzle.id];
      render(-1); openDialog(true);
    });
  }

  if (params.has("stat")) openDialog(false);

  render(-1);
  if (archive && (mainDone || archDone)) {
    askArchive();
  }
})();
