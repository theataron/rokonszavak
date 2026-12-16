/* Rokonszavak – hangok. Nincs hangfájl: minden hang a böngészőben készül (Web Audio),
   így nem kell semmit letölteni, és a lap ugyanolyan gyors marad.

   A játék így szól hozzá:  window.rszHang("valaszt", 3)
   Események: valaszt(n), vissza, tele, keveres, torles, talalat(szint), majdnem, hiba,
              gyozelem, vereseg, mar-volt

   Kijelöléskor és levételkor ugyanaz a dupla műanyag kattanás szól, minden kártyánál. Megtalált
   csoportnál a kocka „bekattan”: gyorsuló racsnizás és egy koppanás. A győzelemnél
   (és csak ott) dallam szól: cimbalom-fanfár, három felfelé lépő pengetés és egy akkord.

   A ki/be kapcsoló állapota a rokonszavak-hang kulcsban van ("be" / "ki").
   Ez új, önálló kulcs: a rokonszavak-v1 játékállást nem érinti. */
(function () {
  var KULCS = "rokonszavak-hang";
  var be = true;
  try { be = localStorage.getItem(KULCS) !== "ki"; } catch (e) {}

  var ctx = null, fo = null, zajPuffer = null;

  /* Az AudioContext csak felhasználói érintés után indulhat (mobilon kötelező). */
  function hangkeszlet() {
    /* iPhone-on a hang „suspended” vagy „interrupted” lehet (pl. hívás, appváltás után): újraindítjuk */
    if (ctx) { if (ctx.state !== "running") { try { ctx.resume(); } catch (e) {} } return ctx; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    window.__rszCtx = ctx; /* csak a /hangteszt/ oldal állapotkijelzőjének */
    fo = ctx.createGain();
    fo.gain.value = 0.55;
    var komp = ctx.createDynamicsCompressor();
    komp.threshold.value = -14; komp.ratio.value = 4;
    fo.connect(komp); komp.connect(ctx.destination);
    zajPuffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    var d = zajPuffer.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  /* Feloldás: iPhone-on csak érintés VÉGE (touchend) vagy kattintás számít felhasználói műveletnek,
     a pointerdown nem. Ilyenkor indítjuk a hangot, és lejátszunk egy néma mintát (a régi iOS-eknek kell). */
  function felold() {
    if (!be) return;
    var c = hangkeszlet();
    if (!c) return;
    try {
      var b = c.createBuffer(1, 1, 22050), s = c.createBufferSource();
      s.buffer = b; s.connect(c.destination); s.start(0);
    } catch (e) {}
    if (c.state === "running") {
      ["touchend", "click", "keydown"].forEach(function (ev) { window.removeEventListener(ev, felold, true); });
    }
  }
  ["touchend", "click", "keydown"].forEach(function (ev) { window.addEventListener(ev, felold, true); });
  /* visszatéréskor (másik appból) újra élesztjük */
  document.addEventListener("visibilitychange", function () { if (!document.hidden && ctx && ctx.state !== "running") { try { ctx.resume(); } catch (e) {} } });

  function T(ido) { return ctx.currentTime + (ido || 0); }
  function burok(g, t, v, fel, le) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + fel);
    g.gain.exponentialRampToValueAtTime(0.0001, t + fel + le);
  }
  function osc(tipus, f, t, hossz, cel) {
    var o = ctx.createOscillator();
    o.type = tipus; o.frequency.value = f;
    o.connect(cel); o.start(t); o.stop(t + hossz + 0.05);
    return o;
  }
  /* szűrt zajlöket: kattanás, billentyű, zörgés alapja */
  function zaj(t, hossz, v, szuroTipus, f, Q) {
    var z = ctx.createBufferSource(), sz = ctx.createBiquadFilter(), g = ctx.createGain();
    z.buffer = zajPuffer;
    sz.type = szuroTipus; sz.frequency.value = f; sz.Q.value = Q || 1;
    burok(g, t, v, 0.001, hossz);
    z.connect(sz); sz.connect(g); g.connect(fo);
    z.start(t, Math.random() * 0.2); z.stop(t + hossz + 0.02);
    return sz;
  }

  /* ---------- hangszerek ---------- */
  /* a kattanások „színe” kattanásonként picit fényesebb (nem dallam, csak a kattanás élessége) */
  function szin(lepes) { return 293.66 * Math.pow(2, [0, 2, 4, 7, 9][lepes % 5] / 12 + Math.floor(lepes / 5)); }
  /* kijelölés kattanása: rövid, éles, műanyag */
  function tekerKatt(f, ido, v) {
    var t = T(ido); v = v == null ? 0.5 : v;
    zaj(t, 0.012, v, "bandpass", f * 5, 6);
    zaj(t, 0.006, v * 0.5, "highpass", 4000, 0.7);
    var g = ctx.createGain(); g.connect(fo);
    osc("square", f * 2, t, 0.02, g);
    burok(g, t, v * 0.12, 0.001, 0.018);
  }
  /* műanyag kattanás (a kocka tekerése). f: a kattanás „színe”, nem dallam */
  function katt(ido, v, f) {
    var t = T(ido); v = v == null ? 0.5 : v; f = (f || 1) * (0.97 + Math.random() * 0.06);
    zaj(t, 0.012, v, "bandpass", 2300 * f, 6);
    zaj(t, 0.006, v * 0.5, "highpass", 4000, 0.7);
    var g = ctx.createGain(); g.connect(fo);
    osc("square", 900 * f, t, 0.02, g);
    burok(g, t, v * 0.1, 0.001, 0.016);
  }
  /* bekattanás: tompa koppanás + kattanás */
  function klakk(ido, v) {
    var t = T(ido); v = v == null ? 0.5 : v;
    var g = ctx.createGain(); g.connect(fo);
    var o = osc("sine", 190, t, 0.09, g);
    o.frequency.exponentialRampToValueAtTime(110, t + 0.07);
    burok(g, t, v * 0.7, 0.002, 0.08);
    zaj(t, 0.02, v * 0.7, "bandpass", 1300, 3);
  }
  /* racsni: n kattanás, egyre gyorsabban */
  function racsni(ido, n, v, kezd, veg) {
    var t = ido || 0, lep = kezd || 0.05;
    for (var i = 0; i < n; i++) { katt(t, (v || 0.32) * (0.8 + Math.random() * 0.3)); t += lep; lep += ((veg || 0.018) - lep) / (n - i); }
    return t;
  }
  /* cimbalomszerű pengetés: két kicsit elhangolt húr, fényes indulás, lassú lecsengés */
  function peng(f, ido, L, v) {
    var t = T(ido); v = v == null ? 0.2 : v; L = L || 1;
    var lp = ctx.createBiquadFilter(), g = ctx.createGain();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(f * 7, t); lp.frequency.exponentialRampToValueAtTime(f * 1.6, t + L * 0.7);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.004);
    g.gain.exponentialRampToValueAtTime(v * 0.35, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + L);
    [-5, 5].forEach(function (c) { var o = osc("triangle", f, t, L, lp); o.detune.value = c; });
    lp.connect(g); g.connect(fo);
  }
  /* tompa puffanás (tévedés) */
  function puffan(ido, v) {
    var t = T(ido); v = v == null ? 0.6 : v;
    var g = ctx.createGain(); g.connect(fo);
    var o = osc("sine", 150, t, 0.25, g);
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(62, t + 0.16);
    burok(g, t, v, 0.006, 0.21);
  }

  function rezeg(minta) {
    if (navigator.vibrate) { try { navigator.vibrate(minta); } catch (e) {} }
  }
  var ESEMENY = {
    /* kijelölés és levétel: ugyanaz a dupla kattanás, mindig ugyanolyan */
    valaszt: function () { tekerKatt(szin(3), 0, 0.35); tekerKatt(szin(2), 0.04, 0.25); },
    vissza: function () { tekerKatt(szin(3), 0, 0.35); tekerKatt(szin(2), 0.04, 0.25); },
    tele: function () { tekerKatt(szin(2), 0, 0.4); tekerKatt(szin(2), 0.08, 0.3); },
    torles: function () { for (var i = 0; i < 4; i++) tekerKatt(szin(8 - i), i * 0.03, 0.3); },
    "mar-volt": function () { tekerKatt(szin(3), 0, 0.35); },
    keveres: function () { for (var i = 0; i < 12; i++) tekerKatt(szin(3 + Math.floor(Math.random() * 7)), i * 0.022 + Math.random() * 0.008, 0.22 + Math.random() * 0.15); },
    /* szint 1–4: minél nehezebb, annál hosszabb a tekerés, mielőtt bekattan */
    talalat: function (sz) { var t = racsni(0, 5 + (sz || 1) * 2, 0.3, 0.06, 0.016); klakk(t + 0.02, 0.6); rezeg(18); },
    majdnem: function () { puffan(0, 0.45); katt(0.2, 0.3); katt(0.3, 0.3); rezeg([25, 40, 25]); },
    hiba: function () { puffan(0, 0.6); puffan(0.12, 0.35); rezeg(60); },
    /* cimbalom-fanfár D-dúrban: D–Fisz–A, aztán a teljes akkord */
    gyozelem: function () {
      [587.33, 739.99, 880].forEach(function (f, k) { peng(f, k * 0.13, 1.2, 0.2); });
      [293.66, 587.33, 739.99, 880, 1174.66].forEach(function (f, k) { peng(f, 0.42 + k * 0.012, 2.2, 0.13); });
      rezeg([20, 50, 20, 50, 40]);
    },
    vereseg: function () { racsni(0, 8, 0.25, 0.03, 0.11); puffan(0.7, 0.4); }
  };

  window.rszHang = function (nev, a) {
    if (!be || !ESEMENY[nev]) return;
    if (!hangkeszlet()) return;
    try { ESEMENY[nev](a); } catch (e) {}
  };

  function gomb() {
    var g = document.getElementById("btn-hang");
    if (!g) return;
    function frissit() {
      g.setAttribute("aria-pressed", be ? "true" : "false");
      g.title = be ? "Hangok kikapcsolása" : "Hangok bekapcsolása";
      g.setAttribute("aria-label", g.title);
    }
    g.addEventListener("click", function () {
      be = !be;
      try { localStorage.setItem(KULCS, be ? "be" : "ki"); } catch (e) {}
      frissit();
      if (be) window.rszHang("valaszt", 1);
    });
    frissit();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gomb);
  else gomb();
})();
