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
    setTimeout(function () { openDialog(true); }, 1100);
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
    $("modal-stats").className = "stats ketto";
    $("modal-stats").innerHTML =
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
    $("modal-toast").textContent = "";
    var dlg = $("dialog");
    if (!dlg.open) dlg.showModal();
  }

  /* Megosztható szöveg. A dátum a feladványé (start), nem a mai nap, így mindenki ugyanazt osztja meg.
     A link legyen a legutolsó, különben egyes üzenetküldők nem mutatnak előnézetet.
     Az utm_ paraméterekből látszik a GA4-ben, hogy a látogató megosztott linkről jött. */
  function shareText() {
    var d = parseDate(puzzle.start);
    var result = state.status !== "won" ? "Ez most nem sikerült"
      : state.mistakes === 0 ? "Hibátlanul megoldva ✨" : "Megoldva " + state.mistakes + " hibával";
    return [
      "Rokonszavak – " + d.getFullYear() + ". " + formatDay(d),
      result,
      "",
      "Magyar szójáték: 16 szó, 4 rejtett csoport – öt perc agytorna.",
      "Megoldod te is? rokonszavak.hu/?utm_source=share&utm_medium=social"
    ].join("\n");
  }
  function share() {
    track("share_result", { result: state.status === "won" ? "success" : "fail" });
    var text = shareText();
    if (navigator.share) {
      navigator.share({ text: text }).catch(function () {});
      return;
    }
    var done = function () { $("modal-toast").textContent = "Kimásoltuk az eredményt, beillesztheted bárhova."; };
    if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done, done); return; }
    var ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove(); done();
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
