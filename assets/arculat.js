/* Rokonszavak – arculati rétegek (csak díszítés, a játékmenethez nem nyúl).
   1. Kötés: a kijelölt szavakat színes szál köti össze a kijelölés sorrendjében
      (1 → 2 → 3 → 4), a négy szintszínnel, a matricák közötti réseken futva.
      A jatek.js hívja: window.rszKotes()
   2. Háttér: html[data-hatter="szalak"]: négy metrótérkép-szerű vonal a négy szintszínnel.
      Minden látogatónak ugyanaz az elrendezés. */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  function el(nev, attr) {
    var e = document.createElementNS(NS, nev);
    for (var k in attr) e.setAttribute(k, attr[k]);
    return e;
  }
  var SZINEK = ["var(--szint-1)", "var(--szint-2)", "var(--szint-3)", "var(--szint-4)"];
  var csokkentett = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function veletlen(mag) { return function () { mag = (mag * 16807) % 2147483647; return (mag - 1) / 2147483646; }; }

  /* ---------- 1. kötés a kijelölt szavak között ----------
     A szál a matricák közötti réseken fut (mint a kocka barázdái), így soha nem takar ki szót.
     A már meglévő szakaszok a helyükön maradnak; csak az új rajzolódik ki, a törölt visszahúzódik. */
  var szakaszok = {};   /* kulcs: "szóA|szóB|sorszám" -> { g, d } */
  var racsAzon = null;
  function utvonal(grid, A, B) {
    var t0 = grid.querySelector(".tile");
    var w = t0.offsetWidth, h = t0.offsetHeight;
    var cs = getComputedStyle(grid), gx = parseFloat(cs.columnGap) || 8, gy = parseFloat(cs.rowGap) || 8;
    var sorok = Math.round((grid.clientHeight + gy) / (h + gy));
    function hely(t) { return { c: Math.round(t.offsetLeft / (w + gx)), r: Math.round(t.offsetTop / (h + gy)) }; }
    function X(c) { return c * (w + gx); }
    function Y(r) { return r * (h + gy); }
    var a = hely(A), b = hely(B), dc = b.c - a.c, dr = b.r - a.r;
    if (dr === 0 && Math.abs(dc) === 1) {
      var y = Y(a.r) + h / 2;
      return [[dc > 0 ? X(a.c) + w : X(a.c), y], [dc > 0 ? X(b.c) : X(b.c) + w, y]];
    }
    if (dc === 0 && Math.abs(dr) === 1) {
      var x = X(a.c) + w / 2;
      return [[x, dr > 0 ? Y(a.r) + h : Y(a.r)], [x, dr > 0 ? Y(b.r) : Y(b.r) + h]];
    }
    var le = dr > 0 || (dr === 0 && a.r < sorok - 1);
    var sorkozY = le ? Y(a.r) + h + gy / 2 : Y(a.r) - gy / 2;
    var balra = dc > 0 || (dc === 0 && a.c === 3);
    var oszlopkozX = balra ? X(b.c) - gx / 2 : X(b.c) + w + gx / 2;
    return [[X(a.c) + w / 2, le ? Y(a.r) + h : Y(a.r)], [X(a.c) + w / 2, sorkozY], [oszlopkozX, sorkozY],
            [oszlopkozX, Y(b.r) + h / 2], [balra ? X(b.c) : X(b.c) + w, Y(b.r) + h / 2]];
  }
  /* lekerekített sarkú vonal a pontokon át */
  function utD(pts) {
    var R = 7, d = "M" + pts[0][0] + " " + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var p = pts[i];
      if (i < pts.length - 1) {
        var e = pts[i - 1], n = pts[i + 1];
        var l1 = Math.hypot(p[0] - e[0], p[1] - e[1]) || 1, l2 = Math.hypot(n[0] - p[0], n[1] - p[1]) || 1;
        var r = Math.min(R, l1 / 2, l2 / 2);
        d += "L" + (p[0] - (p[0] - e[0]) / l1 * r) + " " + (p[1] - (p[1] - e[1]) / l1 * r);
        d += "Q" + p[0] + " " + p[1] + " " + (p[0] + (n[0] - p[0]) / l2 * r) + " " + (p[1] + (n[1] - p[1]) / l2 * r);
      } else d += "L" + p[0] + " " + p[1];
    }
    return d;
  }
  window.rszKotes = function () {
    var grid = document.getElementById("grid");
    if (!grid) return;
    var svg = grid.querySelector(".kotes");
    /* ha a rács újrarajzolódott (keverés, megfejtés), az új szakaszok animáció nélkül jönnek */
    var friss = false;
    if (!svg) {
      svg = el("svg", { "class": "kotes", "aria-hidden": "true" });
      svg.appendChild(el("defs", {}));
      grid.appendChild(svg);
      if (racsAzon) friss = true;
      szakaszok = {};
    }
    racsAzon = true;
    svg.setAttribute("width", grid.clientWidth); svg.setAttribute("height", grid.clientHeight);
    var csempek = Array.prototype.slice.call(grid.querySelectorAll(".tile[data-n]"))
      .sort(function (a, b) { return a.dataset.n - b.dataset.n; });
    var kell = {}, gyoker = getComputedStyle(document.documentElement);
    for (var i = 0; i < csempek.length - 1; i++) {
      var A = csempek[i], B = csempek[i + 1];
      var kulcs = A.dataset.word + "|" + B.dataset.word + "|" + i;
      var pts = utvonal(grid, A, B);
      /* a végpontok 3 px-szel kívül a matricán, hogy a pötty ne érjen bele a szóba */
      [[0, 1], [pts.length - 1, pts.length - 2]].forEach(function (v) {
        var P = pts[v[0]], N = pts[v[1]], l = Math.hypot(N[0] - P[0], N[1] - P[1]) || 1, k = Math.min(3, l / 2);
        pts[v[0]] = [P[0] + (N[0] - P[0]) / l * k, P[1] + (N[1] - P[1]) / l * k];
      });
      var d = utD(pts);
      kell[kulcs] = true;
      var sz = szakaszok[kulcs];
      if (sz && sz.d === d) continue;
      if (sz) { sz.g.remove(); }
      var p = pts[0], q = pts[pts.length - 1], id = "kg" + Math.random().toString(36).slice(2, 8);
      var gr = el("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: p[0], y1: p[1], x2: q[0] + 0.01, y2: q[1] + 0.01 });
      gr.appendChild(el("stop", { offset: "0", "stop-color": gyoker.getPropertyValue("--szint-" + (i + 1)) }));
      gr.appendChild(el("stop", { offset: "1", "stop-color": gyoker.getPropertyValue("--szint-" + (i + 2)) }));
      svg.firstChild.appendChild(gr);
      var g = el("g", { "class": "kotes-szakasz" });
      var burok = el("path", { d: d, "class": "kotes-burok" });
      var szal = el("path", { d: d, "class": "kotes-szal", stroke: "url(#" + id + ")" });
      var feny = el("path", { d: d, "class": "kotes-feny" });
      var p1 = el("circle", { cx: p[0], cy: p[1], r: 3.5, "class": "kotes-pont elso", fill: SZINEK[i] });
      var p2 = el("circle", { cx: q[0], cy: q[1], r: 3.5, "class": "kotes-pont utolso", fill: SZINEK[i + 1] });
      [burok, szal, feny, p1, p2].forEach(function (x) { g.appendChild(x); });
      g.style.setProperty("--i", i);
      svg.appendChild(g);
      var L = szal.getTotalLength ? szal.getTotalLength() : 100;
      g.style.setProperty("--L", L);
      if (!friss && !sz && !csokkentett) g.classList.add("uj");
      szakaszok[kulcs] = { g: g, d: d, gr: gr };
    }
    /* ami már nem kell, visszahúzódik */
    Object.keys(szakaszok).forEach(function (k) {
      if (kell[k]) return;
      var sz = szakaszok[k]; delete szakaszok[k];
      if (csokkentett) { sz.g.remove(); sz.gr.remove(); return; }
      sz.g.classList.remove("uj"); sz.g.classList.add("ki");
      setTimeout(function () { sz.g.remove(); sz.gr.remove(); }, 260);
    });
    /* négy kijelölt: fény fut végig a szálon 1 → 4 */
    svg.classList.toggle("teljes", csempek.length === 4);
  };
  window.addEventListener("resize", function () {
    var grid = document.getElementById("grid"), svg = grid && grid.querySelector(".kotes");
    if (svg) { svg.remove(); }
    if (window.rszKotes) window.rszKotes();
  });

  /* ---------- 2. háttér ---------- */
  function hatterSvg(W, H) {
    return el("svg", { "class": "hatter-reteg", "aria-hidden": "true", viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "xMidYMid slice" });
  }
  /* Szálak: a kijelölés szálai nagyban, metrótérkép-szerűen futnak át a lapon */
  function szalak(W, H) {
    var r = veletlen(4187), svg = hatterSvg(W, H), c = W < 600 ? 30 : 44;
    function kerek(pts, R) {
      var dd = "M" + pts[0][0] + " " + pts[0][1];
      for (var i = 1; i < pts.length; i++) {
        var p = pts[i];
        if (i < pts.length - 1) {
          var e = pts[i - 1], n = pts[i + 1], l1 = Math.hypot(p[0] - e[0], p[1] - e[1]) || 1, l2 = Math.hypot(n[0] - p[0], n[1] - p[1]) || 1, rr = Math.min(R, l1 / 2, l2 / 2);
          dd += "L" + (p[0] - (p[0] - e[0]) / l1 * rr) + " " + (p[1] - (p[1] - e[1]) / l1 * rr) + "Q" + p[0] + " " + p[1] + " " + (p[0] + (n[0] - p[0]) / l2 * rr) + " " + (p[1] + (n[1] - p[1]) / l2 * rr);
        } else dd += "L" + p[0] + " " + p[1];
      }
      return dd;
    }
    /* négy vonal, mindegyik végigfut a lapon balról jobbra, közben fel-le lépcsőzik, mint egy metrótérképen */
    for (var k = 0; k < 4; k++) {
      var y = Math.round(H * (0.12 + 0.24 * k) / c), x = -2, pts = [[x * c, y * c]];
      while (x * c < W + 2 * c) {
        x += 3 + Math.floor(r() * 5); pts.push([x * c, y * c]);
        r();
        y += (r() < 0.5 ? -1 : 1) * (1 + Math.floor(r() * 2)); pts.push([x * c, y * c]);
      }
      var dd = kerek(pts, c * 0.6);
      svg.appendChild(el("path", { d: dd, "class": "hs-burok" }));
      svg.appendChild(el("path", { d: dd, "class": "hs-szal", stroke: SZINEK[k] }));
    }
    return svg;
  }
  var GENERATOR = { szalak: szalak };
  var kesz = "";
  function hatter(eroltet) {
    var tipus = document.documentElement.dataset.hatter || "";
    var W = document.documentElement.clientWidth || window.innerWidth, H = Math.max(window.innerHeight, 700), jel = tipus + W;
    if (!eroltet && jel === kesz) return;
    kesz = jel;
    var regi = document.querySelector(".hatter-reteg"); if (regi) regi.remove();
    if (!GENERATOR[tipus]) return;
    document.body.insertBefore(GENERATOR[tipus](W, H), document.body.firstChild);
  }
  window.rszHatter = function (tipus) { document.documentElement.dataset.hatter = tipus; hatter(true); };
  function indul() {
    hatter();
    var idozito;
    window.addEventListener("resize", function () { clearTimeout(idozito); idozito = setTimeout(hatter, 200); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", indul);
  else indul();
})();
