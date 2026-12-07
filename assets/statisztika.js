/* Rokonszavak – szerveroldali statisztika.

   Mit csinál: elküldi a befejezett kör eredményét, és visszakapja, hogyan áll
   a mai mezőny. Ezen kívül egyszer felküldi a böngészőben már meglévő
   előzményt, és lekéri a rendszeres játékosok átlagát.

   Amit NEM csinál: nem nyúl a rokonszavak-v1 kulcshoz, és nem befolyásolja a
   játékot. Minden hívás csendben elhal, ha nincs hálózat vagy hibázik a
   szerver: a hívó null-t kap, és a játék megy tovább.

   Tárolás: külön kulcs (rokonszavak-jatekos), benne egy véletlen azonosító,
   a mentés be/ki állapota, és hogy az előzmény behúzása megtörtént-e.
   A megjelenítés mindig a rokonszavak-v1-ből megy, ez csak másolat. */
(function () {
  var CIM = "https://xtppdswqljtsfyxvxwix.supabase.co";
  var KULCS = "sb_publishable_AsTEA-hcDLDcqHsDenyQ1Q_2KqEJynW";
  var KEY = "rokonszavak-jatekos";
  var IDOKORLAT = 6000;

  function veletlenAzonosito() {
    try {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      var b = new Uint8Array(16);
      crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      var h = [].map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
      return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
    } catch (e) { return null; }
  }

  function olvas() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "null"); return v && typeof v === "object" ? v : null; }
    catch (e) { return null; }
  }
  function ir(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  /* Az azonosító az első hívásnál jön létre. Ha a böngésző nem enged tárolni
     (privát mód, letiltott tárhely), minden hívás kimarad. */
  function allapot() {
    var a = olvas();
    if (!a || !a.id) {
      var id = veletlenAzonosito();
      if (!id) return null;
      a = { id: id, mentes: true, behuzva: false };
      ir(a);
    }
    if (a.mentes !== false) a.mentes = true;
    return a;
  }

  function hivas(fuggveny, test) {
    var vezerlo = window.AbortController ? new AbortController() : null;
    var ido = vezerlo ? setTimeout(function () { vezerlo.abort(); }, IDOKORLAT) : null;
    return fetch(CIM + "/rest/v1/rpc/" + fuggveny, {
      method: "POST",
      headers: { "apikey": KULCS, "Content-Type": "application/json" },
      body: JSON.stringify(test || {}),
      signal: vezerlo ? vezerlo.signal : undefined
    }).then(function (v) {
      if (ido) clearTimeout(ido);
      if (!v.ok) return null;
      return v.json();
    }).catch(function () {
      if (ido) clearTimeout(ido);
      return null;
    });
  }

  var API = {
    /* Be van-e kapcsolva az eredmények mentése. */
    mentes: function () { var a = allapot(); return !!(a && a.mentes); },

    mentesAllit: function (be) {
      var a = allapot();
      if (!a) return;
      a.mentes = !!be;
      ir(a);
    },

    /* A kör végén ezt hívjuk. Ha a mentés ki van kapcsolva, nem küldünk be
       semmit, de az összevetést akkor is lekérjük: az összesített adat
       lekérése nem tárol a látogatóról semmit. */
    bekuldes: function (feladvanyId, hibak, megoldva, tartam) {
      var a = allapot();
      if (!a) return Promise.resolve(null);
      if (!a.mentes) return API.maiAllas(feladvanyId, hibak, megoldva);
      return hivas("eredmeny_bekuldes", {
        p_feladvany_id: String(feladvanyId),
        p_jatekos_id: a.id,
        p_hibak: megoldva ? hibak : 4,
        p_megoldva: !!megoldva,
        p_tartam: tartam || null
      }).then(function (v) {
        /* Ha a szerver visszadobta (pl. nem a futó feladvány), az összevetést
           attól még meg tudjuk mutatni. */
        return v || API.maiAllas(feladvanyId, hibak, megoldva);
      });
    },

    maiAllas: function (feladvanyId, hibak, megoldva) {
      return hivas("mai_allas", {
        p_feladvany_id: String(feladvanyId),
        p_hibak: megoldva ? hibak : 4,
        p_megoldva: !!megoldva
      });
    },

    atlag: function () { return hivas("rendszeres_atlag", {}); },

    /* A böngészőben meglévő előzmény egyszeri felküldése. A szerver is
       őrzi, hogy megtörtént-e, de itt is megjegyezzük, hogy ne hívjuk
       feleslegesen. Az archív köröket a hívó nem adja át. */
    behuzas: function (sorok) {
      var a = allapot();
      if (!a || !a.mentes || a.behuzva || !sorok || !sorok.length) return Promise.resolve(null);
      a.behuzva = true;
      ir(a);
      return hivas("elozmeny_behuzas", { p_jatekos_id: a.id, p_sorok: sorok.slice(0, 2000) })
        .then(function (v) {
          /* Ha nem sikerült, legközelebb próbálkozhatunk újra. */
          if (!v) { var b = olvas(); if (b) { b.behuzva = false; ir(b); } }
          return v;
        });
    },

    /* Törlés: a szerveren minden sor eltűnik, utána új azonosítót kap a
       böngésző, és a mentés kikapcsol. Így a korábbi előzmény nem kerül
       vissza egy újabb behúzással. A rokonszavak-v1-hez nem nyúlunk: a
       játékos saját statisztikája a böngészőben marad. */
    torles: function () {
      var a = allapot();
      if (!a) return Promise.resolve(null);
      return hivas("jatekos_torles", { p_jatekos_id: a.id }).then(function (v) {
        if (!v) return null;
        var uj = veletlenAzonosito();
        ir({ id: uj || a.id, mentes: false, behuzva: true });
        return v;
      });
    }
  };

  window.RSZStat = API;
})();
