/* =====================================================================
   FELADVÁNYOK – ezt a fájlt a build.py generálja a feladvanyok.xlsx-ből.
   NE szerkeszd kézzel: a munkafüzetet írd át, és futtasd a build.py-t.
   - start: az a nap, amikor a feladvány élesedik (ÉÉÉÉ-HH-NN, budapesti idő)
   - level: 1 = legkönnyebb ... 4 = legtrükkösebb
   - note: rövid kiegészítés, ami a megfejtés után jelenik meg
   ===================================================================== */
window.FELADVANYOK = [
  {
    "id": 1,
    "start": "2026-09-21",
    "groups": [
      { "level": 1, "title": "Testrészek", "words": ["Könyök", "Boka", "Térd", "Tarkó"] },
      { "level": 2, "title": "Húsvéti hagyományok", "words": ["Tojás", "Sonka", "Barka", "Kölni"], "note": "A kölni a locsolkodás kelléke." },
      { "level": 3, "title": "Népi hangszerek", "words": ["Citera", "Tárogató", "Cimbalom", "Duda"] },
      { "level": 4, "title": "Főnevek, amelyek igék is", "words": ["Dob", "Nyúl", "Szív", "Fog"], "note": "Dobni, nyúlni, szívni, fogni." }
    ]
  },
  {
    "id": "rsz-002",
    "start": "2026-09-24",
    "groups": [
      { "level": 1, "title": "Magyar levesek", "words": ["Palóc", "Jókai", "Újházi", "Gulyás"] },
      { "level": 2, "title": "Budapesti hidak", "words": ["Lánc", "Erzsébet", "Margit", "Szabadság"] },
      { "level": 3, "title": "Foglalkozás és gyakori vezetéknév", "words": ["Kovács", "Szabó", "Molnár", "Halász"] },
      { "level": 4, "title": "Amit le lehet tenni", "words": ["Vizsga", "Eskü", "Fegyver", "Lant"] }
    ]
  },
  {
    "id": "rsz-003",
    "start": "2026-09-25",
    "groups": [
      { "level": 1, "title": "Csillagjegyek", "words": ["Rák", "Kos", "Bika", "Ikrek"] },
      { "level": 2, "title": "Magyar kutyafajták", "words": ["Puli", "Vizsla", "Kuvasz", "Pumi"] },
      { "level": 3, "title": "Aminek nyelve van", "words": ["Cipő", "Harang", "Öv", "Mérleg"] },
      { "level": 4, "title": "Egy betű cseréjével vármegye", "words": ["Fehér", "Bélés", "Rest", "Volna"], "note": "Fejér, Békés, Pest, Tolna" }
    ]
  },
  {
    "id": "rsz-004",
    "start": "2026-09-26",
    "groups": [
      { "level": 1, "title": "Magyar kártya színei", "words": ["Makk", "Tök", "Zöld", "Piros"] },
      { "level": 2, "title": "Pálinkafajták", "words": ["Barack", "Szilva", "Törköly", "Kökény"] },
      { "level": 3, "title": "Ételnév, ami személynévből jön", "words": ["Dobos", "Rigó", "Esterházy", "Zserbó"], "note": "Dobos C. József, Rigó Jancsi, Esterházy Pál, Gerbeaud Emil" },
      { "level": 4, "title": "Amit el lehet sütni", "words": ["Poén", "Puska", "Vicc", "Ágyú"] }
    ]
  },
  {
    "id": "rsz-005",
    "start": "2026-09-27",
    "groups": [
      { "level": 1, "title": "Magyar rajzfilmfigurák", "words": ["Vuk", "Süsü", "Frakk", "Kukori"] },
      { "level": 2, "title": "___ + ÓRA", "words": ["Nap", "Homok", "Inga", "Torony"] },
      { "level": 3, "title": "Keresztnévvel kezdődik", "words": ["Katapult", "Liliom", "Andorra", "Ferences"], "note": "Kata, Lili, Andor, Ferenc" },
      { "level": 4, "title": "Visszafelé olvasva is magyar szó", "words": ["Kar", "Kép", "Lát", "Tér"], "note": "rak, pék, tál, rét" }
    ]
  },
  {
    "id": "rsz-006",
    "start": "2026-09-28",
    "groups": [
      { "level": 1, "title": "Sakkfigurák", "words": ["Bástya", "Futó", "Huszár", "Vezér"] },
      { "level": 2, "title": "Magyar folyók", "words": ["Tisza", "Dráva", "Rába", "Sajó"] },
      { "level": 3, "title": "Amit fel lehet venni", "words": ["Telefon", "Kabát", "Kölcsön", "Verseny"] },
      { "level": 4, "title": "Amit meg lehet oldani", "words": ["Rejtvény", "Feladat", "Csomó", "Cipőfűző"] }
    ]
  },
  {
    "id": "rsz-007",
    "start": "2026-09-29",
    "groups": [
      { "level": 1, "title": "Madarak", "words": ["Gólya", "Fecske", "Bagoly", "Pinty"] },
      { "level": 2, "title": "___ + KÖNYV", "words": ["Tan", "Szak", "Mese", "Zseb"] },
      { "level": 3, "title": "Aminek füle van", "words": ["Bögre", "Kosár", "Fazék", "Zsák"] },
      { "level": 4, "title": "Pénznemek, amik mást is jelentenek", "words": ["Font", "Márka", "Korona", "Frank"] }
    ]
  },
  {
    "id": "rsz-008",
    "start": "2026-09-30",
    "groups": [
      { "level": 1, "title": "Gombák", "words": ["Vargánya", "Csiperke", "Galóca", "Rizike"] },
      { "level": 2, "title": "Balatoni települések", "words": ["Tihany", "Siófok", "Fonyód", "Keszthely"] },
      { "level": 3, "title": "Amit el lehet kapni", "words": ["Labda", "Nátha", "Fonál", "Tolvaj"] },
      { "level": 4, "title": "Magyar városok anagrammái", "words": ["Rege", "Gulya", "Kóma", "Degesz"], "note": "Eger, Gyula, Makó, Szeged" }
    ]
  },
  {
    "id": "rsz-009",
    "start": "2026-10-01",
    "groups": [
      { "level": 1, "title": "Fűszerek", "words": ["Kapor", "Bors", "Kömény", "Babér"] },
      { "level": 2, "title": "SZÉL + ___", "words": ["Csend", "Vihar", "Kakas", "Malom"] },
      { "level": 3, "title": "Oda-vissza ugyanaz", "words": ["Görög", "Kerek", "Pap", "Sas"] },
      { "level": 4, "title": "___ + LÁB", "words": ["Szék", "Asztal", "Kamat", "Gólya"] }
    ]
  },
  {
    "id": "rsz-010",
    "start": "2026-10-02",
    "groups": [
      { "level": 1, "title": "Magyar sajtok", "words": ["Trappista", "Pannónia", "Óvári", "Karaván"] },
      { "level": 2, "title": "SZEM + ___", "words": ["Üveg", "Héj", "Golyó", "Tanú"] },
      { "level": 3, "title": "Amit be lehet tartani", "words": ["Szó", "Ígéret", "Szabály", "Távolság"] },
      { "level": 4, "title": "Városok, amik köznevek is", "words": ["Tata", "Baja", "Gyula", "Hajós"] }
    ]
  },
  {
    "id": "rsz-011",
    "start": "2026-10-03",
    "groups": [
      { "level": 1, "title": "Budapesti metrómegállók", "words": ["Astoria", "Blaha", "Opera", "Lehel"] },
      { "level": 2, "title": "Magyar kártyajátékok", "words": ["Ulti", "Römi", "Makaó", "Snapszer"] },
      { "level": 3, "title": "Amit fel lehet állítani", "words": ["Rekord", "Sátor", "Csapat", "Szobor"] },
      { "level": 4, "title": "Ikerszavak első tagja", "words": ["Csiga", "Tarka", "Dimbes", "Ripsz"], "note": "csiga-biga, tarka-barka, dimbes-dombos, ripsz-ropsz" }
    ]
  },
  {
    "id": "rsz-012",
    "start": "2026-10-04",
    "groups": [
      { "level": 1, "title": "Halak", "words": ["Ponty", "Harcsa", "Keszeg", "Csuka"] },
      { "level": 2, "title": "TŰZ + ___", "words": ["Oltó", "Fal", "Csap", "Veszély"] },
      { "level": 3, "title": "Aminek foga van", "words": ["Fésű", "Fűrész", "Gereblye", "Cipzár"] },
      { "level": 4, "title": "Főnév és ige is egyben", "words": ["Vár", "Fog", "Nyúl", "Ég"] }
    ]
  },
  {
    "id": "rsz-013",
    "start": "2026-10-05",
    "groups": [
      { "level": 1, "title": "Magyar borvidékek", "words": ["Tokaj", "Villány", "Eger", "Szekszárd"] },
      { "level": 2, "title": "A Pál utcai fiúk szereplői", "words": ["Nemecsek", "Boka", "Áts", "Geréb"] },
      { "level": 3, "title": "Régi magyar mértékegységek", "words": ["Hold", "Öl", "Icce", "Akó"], "note": "1 hold ≈ 5755 m², 1 icce ≈ 0,8 liter" },
      { "level": 4, "title": "Hangszer rejtőzik a szó elején", "words": ["Dobás", "Sípálya", "Lantos", "Kürtő"], "note": "dob, síp, lant, kürt" }
    ]
  },
  {
    "id": "rsz-014",
    "start": "2026-10-06",
    "groups": [
      { "level": 1, "title": "Retró magyar édességek és üdítők", "words": ["Negro", "Bambi", "Traubi", "Boci"] },
      { "level": 2, "title": "Varrás közben", "words": ["Öltés", "Szegély", "Gombolyag", "Tű"] },
      { "level": 3, "title": "A SZÉP rokon értelmű szavai", "words": ["Csinos", "Bájos", "Takaros", "Helyes"] },
      { "level": 4, "title": "Amit a tűz csinál", "words": ["Pattog", "Lobog", "Izzik", "Sistereg"] }
    ]
  },
  {
    "id": "rsz-015",
    "start": "2026-10-07",
    "groups": [
      { "level": 1, "title": "Tejtermékek", "words": ["Túró", "Tejföl", "Vaj", "Kefir"] },
      { "level": 2, "title": "Magyar zenekarok", "words": ["Omega", "Illés", "Hungária", "Neoton"] },
      { "level": 3, "title": "Kártyázás közben", "words": ["Oszt", "Emel", "Passzol", "Üt"] },
      { "level": 4, "title": "Egy betű cseréjével állat lesz belőle", "words": ["Lila", "Sás", "Eger", "Kassa"], "note": "liba, sas, egér, kacsa" }
    ]
  },
  {
    "id": "rsz-016",
    "start": "2026-10-08",
    "groups": [
      { "level": 1, "title": "Ami a kaszinóban van", "words": ["Rulett", "Zseton", "Krupié", "Jackpot"] },
      { "level": 2, "title": "A BUTA rokon értelmű szavai", "words": ["Ostoba", "Balga", "Együgyű", "Dőre"] },
      { "level": 3, "title": "Horgászfelszerelés", "words": ["Úszó", "Ólom", "Orsó", "Csali"] },
      { "level": 4, "title": "Ital rejtőzik a szó elején", "words": ["Borotva", "Sörény", "Tejút", "Vízum"], "note": "bor, sör, tej, víz" }
    ]
  },
  {
    "id": "rsz-017",
    "start": "2026-10-09",
    "groups": [
      { "level": 1, "title": "Mezei virágok", "words": ["Pipacs", "Nefelejcs", "Margaréta", "Kankalin"] },
      { "level": 2, "title": "Mai magyar márkák", "words": ["Prezi", "Wizz", "Barion", "Nanushka"], "note": "Prezi, Wizz Air, Barion, Nanushka" },
      { "level": 3, "title": "Amit a víz csinál", "words": ["Csobog", "Zubog", "Csordul", "Szivárog"] },
      { "level": 4, "title": "Szám rejtőzik a szó elején", "words": ["Ötlet", "Hatás", "Kétely", "Százalék"], "note": "öt, hat, két, száz" }
    ]
  },
  {
    "id": "rsz-018",
    "start": "2026-10-10",
    "groups": [
      { "level": 1, "title": "Falusi ünnepek", "words": ["Farsang", "Szüret", "Búcsú", "Majális"] },
      { "level": 2, "title": "Sütés közben", "words": ["Dagaszt", "Kel", "Pihen", "Sül"] },
      { "level": 3, "title": "Mai fiatalok szavai", "words": ["Rizz", "Cringe", "Sigma", "Flex"] },
      { "level": 4, "title": "___ + HÁZ", "words": ["Tár", "Üveg", "Kór", "Bér"], "note": "tárház, üvegház, kórház, bérház" }
    ]
  },
  {
    "id": "rsz-019",
    "start": "2026-10-11",
    "groups": [
      { "level": 1, "title": "A magyar labdarúgó-válogatott tagjai", "words": ["Szoboszlai", "Dárdai", "Kerkez", "Dibusz"] },
      { "level": 2, "title": "Asztalos szerszámai", "words": ["Gyalu", "Véső", "Reszelő", "Fúró"] },
      { "level": 3, "title": "Állathangok", "words": ["Nyerít", "Mekeg", "Gágog", "Bőg"] },
      { "level": 4, "title": "Gyümölcs rejtőzik a szóban", "words": ["Almanach", "Meggyőz", "Dióda", "Szederjes"], "note": "alma, meggy, dió, szeder" }
    ]
  },
  {
    "id": "rsz-020",
    "start": "2026-10-12",
    "groups": [
      { "level": 1, "title": "Magyar hegységek", "words": ["Mátra", "Bükk", "Mecsek", "Pilis"] },
      { "level": 2, "title": "Kötelező olvasmányok", "words": ["Toldi", "Tüskevár", "Abigél", "Bogáncs"], "note": "Arany, Fekete István, Szabó Magda" },
      { "level": 3, "title": "A piros árnyalatai", "words": ["Bordó", "Meggy", "Skarlát", "Rőt"] },
      { "level": 4, "title": "A GYORS rokon értelmű szavai", "words": ["Sebes", "Fürge", "Serény", "Szapora"] }
    ]
  },
  {
    "id": "rsz-021",
    "start": "2026-10-13",
    "groups": [
      { "level": 1, "title": "Ami a tolltartóban van", "words": ["Radír", "Vonalzó", "Hegyező", "Filctoll"] },
      { "level": 2, "title": "Ásványok", "words": ["Opál", "Ametiszt", "Jáspis", "Borostyán"] },
      { "level": 3, "title": "A SOK rokon értelmű szavai", "words": ["Rengeteg", "Temérdek", "Számtalan", "Garmada"], "note": "garmada = nagy halom" },
      { "level": 4, "title": "Testrész rejtőzik a szó elején", "words": ["Fülke", "Hasáb", "Karácsony", "Szemét"], "note": "fül, has, kar, szem" }
    ]
  },
  {
    "id": "rsz-022",
    "start": "2026-10-14",
    "groups": [
      { "level": 1, "title": "Magyar várak", "words": ["Siklós", "Sümeg", "Füzér", "Diósgyőr"] },
      { "level": 2, "title": "Magyar feltalálók", "words": ["Rubik", "Bíró", "Kandó", "Jedlik"], "note": "Rubik Ernő, Bíró László, Kandó Kálmán, Jedlik Ányos" },
      { "level": 3, "title": "Kertészkedés közben", "words": ["Metsz", "Ültet", "Öntöz", "Gyomlál"] },
      { "level": 4, "title": "Egy betű cseréjével madár lesz belőle", "words": ["Gálya", "Verés", "Ponty", "Sós"], "note": "gólya, veréb, pinty, sas" }
    ]
  },
  {
    "id": "rsz-023",
    "start": "2026-10-15",
    "groups": [
      { "level": 1, "title": "Magyar tájegységek", "words": ["Hortobágy", "Nyírség", "Hajdúság", "Kiskunság"] },
      { "level": 2, "title": "Népi hangszerek", "words": ["Citera", "Tekerő", "Doromb", "Furulya"] },
      { "level": 3, "title": "A FÁRADT rokon értelmű szavai", "words": ["Nyúzott", "Kimerült", "Bágyadt", "Törődött"] },
      { "level": 4, "title": "Állat rejtőzik a szóban", "words": ["Kosár", "Sasszé", "Borzaszt", "Rákattan"], "note": "kos, sas, borz, rák" }
    ]
  },
  {
    "id": "rsz-024",
    "start": "2026-10-16",
    "groups": [
      { "level": 1, "title": "Zöldségek", "words": ["Retek", "Cékla", "Karalábé", "Padlizsán"] },
      { "level": 2, "title": "Ami a padláson van", "words": ["Pókháló", "Láda", "Gerenda", "Lom"] },
      { "level": 3, "title": "Amit a szél csinál", "words": ["Süvít", "Zúg", "Fütyül", "Tombol"] },
      { "level": 4, "title": "Ország rejtőzik a szóban", "words": ["Kínál", "Kirándul", "Indián", "Románc"], "note": "Kína, Irán, India, Omán" }
    ]
  },
  {
    "id": "rsz-025",
    "start": "2026-10-17",
    "groups": [
      { "level": 1, "title": "Magyar találmányok", "words": ["Gyufa", "Dinamó", "Szódavíz", "Golyóstoll"], "note": "Irinyi (gyufa), Jedlik (dinamó, szódavíz), Bíró (golyóstoll)" },
      { "level": 2, "title": "Fizikai mennyiségek", "words": ["Munka", "Erő", "Nyomás", "Energia"] },
      { "level": 3, "title": "Mértékegységek", "words": ["Láb", "Volt", "Karát", "Év"], "note": "1 láb = 30,48 cm; 1 karát = 0,2 gramm" },
      { "level": 4, "title": "Nyelvtani fogalmak", "words": ["Eset", "Mód", "Szám", "Személy"] }
    ]
  },
  {
    "id": "rsz-026",
    "start": "2026-10-18",
    "groups": [
      { "level": 1, "title": "Testrészek", "words": ["Írisz", "Lép", "Hörgő", "Ér"] },
      { "level": 2, "title": "Szavak az Anyám tyúkjából", "words": ["Morzsa", "Szoba", "Galamb", "Kő"], "note": "Petőfi Sándor verse" },
      { "level": 3, "title": "Kottajelek", "words": ["Kulcs", "Szünet", "Kereszt", "Ütem"], "note": "A kereszt félhanggal feljebb emel" },
      { "level": 4, "title": "Matematikai fogalmak", "words": ["Tört", "Gyök", "Szög", "Sor"] }
    ]
  },
  {
    "id": "rsz-027",
    "start": "2026-10-19",
    "groups": [
      { "level": 1, "title": "Kémiai elemek", "words": ["Szén", "Vas", "Hélium", "Arany"] },
      { "level": 2, "title": "Növényi részek", "words": ["Bibe", "Szár", "Bimbó", "Rügy"], "note": "A bibe a termő felső, ragadós része" },
      { "level": 3, "title": "Hajórészek", "words": ["Orr", "Far", "Árboc", "Kormány"] },
      { "level": 4, "title": "Felszínformák", "words": ["Fok", "Öböl", "Nyereg", "Medence"], "note": "A nyereg két csúcs közti bemélyedés" }
    ]
  },
  {
    "id": "rsz-028",
    "start": "2026-10-20",
    "groups": [
      { "level": 1, "title": "Ami a cukrászdában van", "words": ["Fagylalt", "Krémes", "Somlói", "Rétes"] },
      { "level": 2, "title": "A madár testrészei", "words": ["Csőr", "Toll", "Szárny", "Begy"] },
      { "level": 3, "title": "Az óra részei", "words": ["Mutató", "Rugó", "Inga", "Korona"] },
      { "level": 4, "title": "Optikai fogalmak", "words": ["Fény", "Árnyék", "Tükör", "Lencse"] }
    ]
  },
  {
    "id": "rsz-029",
    "start": "2026-10-21",
    "groups": [
      { "level": 1, "title": "Magyar sörmárkák", "words": ["Soproni", "Dreher", "Borsodi", "Kőbányai"] },
      { "level": 2, "title": "A könyv részei", "words": ["Gerinc", "Fül", "Margó", "Kötés"], "note": "A fül a borító behajtott széle" },
      { "level": 3, "title": "Közgazdasági fogalmak", "words": ["Kamat", "Hozam", "Kínálat", "Mérleg"] },
      { "level": 4, "title": "Jogi fogalmak", "words": ["Per", "Vád", "Tanú", "Ítélet"] }
    ]
  },
  {
    "id": "rsz-030",
    "start": "2026-10-22",
    "groups": [
      { "level": 1, "title": "Konyhai eszközök", "words": ["Habverő", "Fakanál", "Tepsi", "Merőkanál"] },
      { "level": 2, "title": "A számítógépen", "words": ["Egér", "Ablak", "Mappa", "Kukac"] },
      { "level": 3, "title": "A levél részei", "words": ["Nyél", "Fonák", "Csúcs", "Szél"], "note": "A fonák a levél alsó oldala" },
      { "level": 4, "title": "A fog részei", "words": ["Zománc", "Gyökér", "Korona", "Ideg"] }
    ]
  },
  {
    "id": "rsz-031",
    "start": "2026-10-23",
    "groups": [
      { "level": 1, "title": "Magyar néptáncok", "words": ["Verbunk", "Karikázó", "Ugrós", "Legényes"] },
      { "level": 2, "title": "Vigadalom", "words": ["Muri", "Bál", "Dáridó", "Mulatság"], "note": "A dáridó nagy, hangos mulatozás" },
      { "level": 3, "title": "Kerti kéziszerszámok", "words": ["Kasza", "Gereblye", "Kapa", "Villa"] },
      { "level": 4, "title": "___fecske", "words": ["Füsti", "Molnár", "Vörhenyes", "Sarlós"], "note": "Füstifecske, molnárfecske, vörhenyes fecske, sarlósfecske" }
    ]
  },
  {
    "id": "rsz-032",
    "start": "2026-10-24",
    "groups": [
      { "level": 1, "title": "Tüzelőanyagok", "words": ["Fa", "Koksz", "Brikett", "Pellet"] },
      { "level": 2, "title": "Az ujjak nevei", "words": ["Hüvelyk", "Mutató", "Gyűrűs", "Középső"] },
      { "level": 3, "title": "Űrmértékek", "words": ["Gallon", "Pint", "Liter", "Hordó"], "note": "1 pint ≈ 0,57 liter" },
      { "level": 4, "title": "___KŐ", "words": ["Sarok", "Mérföld", "Fog", "Vese"], "note": "Sarokkő, mérföldkő, fogkő, vesekő" }
    ]
  },
  {
    "id": "rsz-033",
    "start": "2026-10-25",
    "groups": [
      { "level": 1, "title": "Katonai rangok", "words": ["Tizedes", "Őrmester", "Hadnagy", "Zászlós"] },
      { "level": 2, "title": "Bányászati fogalmak", "words": ["Tárna", "Vágat", "Csille", "Fejtés"], "note": "A csille a bányában használt kisvasúti kocsi" },
      { "level": 3, "title": "Földtörténeti korok", "words": ["Jura", "Kréta", "Triász", "Perm"] },
      { "level": 4, "title": "___ + PONT", "words": ["Fagy", "Súly", "Tám", "Vég"], "note": "fagypont, súlypont, támpont, végpont" }
    ]
  },
  {
    "id": "rsz-034",
    "start": "2026-10-26",
    "groups": [
      { "level": 1, "title": "Lombhullató fák", "words": ["Tölgy", "Bükk", "Nyír", "Juhar"] },
      { "level": 2, "title": "Zenei hangközök", "words": ["Kvint", "Oktáv", "Terc", "Szekund"] },
      { "level": 3, "title": "A gomba részei", "words": ["Kalap", "Tönk", "Lemez", "Spóra"] },
      { "level": 4, "title": "Rendszertani kategóriák", "words": ["Faj", "Nem", "Rend", "Osztály"] }
    ]
  },
  {
    "id": "rsz-035",
    "start": "2026-10-27",
    "groups": [
      { "level": 1, "title": "Időjárási jelenségek", "words": ["Zivatar", "Dér", "Jégeső", "Köd"] },
      { "level": 2, "title": "Szövetfajták", "words": ["Bársony", "Selyem", "Vászon", "Flanel"] },
      { "level": 3, "title": "Magyar Nobel-díjasok", "words": ["Gábor", "Wigner", "Oláh", "Kertész"], "note": "Gábor Dénes, Wigner Jenő, Oláh György, Kertész Imre" },
      { "level": 4, "title": "Magyar matematikusok", "words": ["Erdős", "Bolyai", "Neumann", "Riesz"], "note": "Erdős Pál, Bolyai János, Neumann János, Riesz Frigyes" }
    ]
  },
  {
    "id": "rsz-036",
    "start": "2026-10-28",
    "groups": [
      { "level": 1, "title": "Ami a patikában található", "words": ["Recept", "Kenőcs", "Tabletta", "Kúp"] },
      { "level": 2, "title": "Az agy részei", "words": ["Kisagy", "Nyúltvelő", "Híd", "Talamusz"], "note": "A híd az agytörzs egyik szakasza" },
      { "level": 3, "title": "Vitaminhiány okozta betegségek", "words": ["Skorbut", "Angolkór", "Beriberi", "Pellagra"] },
      { "level": 4, "title": "Régi pénzérmék", "words": ["Fillér", "Garas", "Peták", "Dukát"] }
    ]
  },
  {
    "id": "rsz-037",
    "start": "2026-10-29",
    "groups": [
      { "level": 1, "title": "Írásjelek", "words": ["Vessző", "Pont", "Zárójel", "Aposztróf"] },
      { "level": 2, "title": "Uralkodóházak", "words": ["Árpád", "Anjou", "Habsburg", "Jagelló"] },
      { "level": 3, "title": "Spanyolország nyelvei", "words": ["Baszk", "Katalán", "Galego", "Asztúr"], "note": "A galego Galicia, az asztúr Asztúria nyelve" },
      { "level": 4, "title": "Nyelvújítási szavak", "words": ["Zongora", "Rovar", "Évszak", "Mérnök"] }
    ]
  },
  {
    "id": "rsz-038",
    "start": "2026-10-30",
    "groups": [
      { "level": 1, "title": "Magyar tavak", "words": ["Balaton", "Velencei", "Fertő", "Hévíz"], "note": "Velencei-tó, Hévízi-tó, Fertő tó" },
      { "level": 2, "title": "Halmazállapotok", "words": ["Szilárd", "Folyékony", "Légnemű", "Plazma"] },
      { "level": 3, "title": "Szőlőfajták", "words": ["Kadarka", "Furmint", "Juhfark", "Ezerjó"] },
      { "level": 4, "title": "Magyar filmrendezők", "words": ["Szabó", "Jancsó", "Tarr", "Enyedi"], "note": "Szabó István, Jancsó Miklós, Tarr Béla, Enyedi Ildikó" }
    ]
  },
  {
    "id": "rsz-039",
    "start": "2026-10-31",
    "groups": [
      { "level": 1, "title": "Magyar népmesei alakok", "words": ["Táltos", "Tündér", "Óriás", "Manó"] },
      { "level": 2, "title": "Középkori fegyverek", "words": ["Buzogány", "Szablya", "Alabárd", "Íj"] },
      { "level": 3, "title": "Magyar világörökségi helyszínek", "words": ["Hollókő", "Aggtelek", "Tokaj", "Hortobágy"] },
      { "level": 4, "title": "Honfoglaló törzsek", "words": ["Nyék", "Megyer", "Tarján", "Jenő"] }
    ]
  },
  {
    "id": "rsz-040",
    "start": "2026-11-01",
    "groups": [
      { "level": 1, "title": "Pénzügyi okmányok", "words": ["Csekk", "Váltó", "Kötvény", "Nyugta"] },
      { "level": 2, "title": "Közterhek", "words": ["Áfa", "Szja", "Illeték", "Vám"], "note": "szja = személyi jövedelemadó" },
      { "level": 3, "title": "Mértani testek", "words": ["Kúp", "Gömb", "Henger", "Hasáb"] },
      { "level": 4, "title": "Statisztikai fogalmak", "words": ["Terjedelem", "Szórás", "Módusz", "Medián"], "note": "A terjedelem a legnagyobb és a legkisebb érték különbsége" }
    ]
  },
  {
    "id": "rsz-041",
    "start": "2026-11-02",
    "groups": [
      { "level": 1, "title": "Építészeti elemek", "words": ["Oromzat", "Pillér", "Boltív", "Zsalu"] },
      { "level": 2, "title": "Szófajok", "words": ["Főnév", "Ige", "Névmás", "Kötőszó"] },
      { "level": 3, "title": "Színházi fogalmak", "words": ["Súgó", "Díszlet", "Kulissza", "Felvonás"] },
      { "level": 4, "title": "Irodalmi műfajok", "words": ["Elégia", "Eposz", "Szonett", "Ballada"] }
    ]
  },
  {
    "id": "rsz-042",
    "start": "2026-11-03",
    "groups": [
      { "level": 1, "title": "Hegymászó felszerelés", "words": ["Kötél", "Karabiner", "Hágóvas", "Sisak"] },
      { "level": 2, "title": "Barlangi képződmények", "words": ["Cseppkő", "Szifon", "Kürtő", "Terem"], "note": "A szifon vízzel telt barlangszakasz" },
      { "level": 3, "title": "Örökléstani fogalmak", "words": ["Gén", "Mutáció", "Genom", "Klón"] },
      { "level": 4, "title": "Magyar irodalmi folyóiratok", "words": ["Nyugat", "Kortárs", "Holmi", "Jelenkor"] }
    ]
  },
  {
    "id": "rsz-043",
    "start": "2026-11-04",
    "groups": [
      { "level": 1, "title": "Úszásnemek", "words": ["Gyors", "Hát", "Mell", "Pillangó"] },
      { "level": 2, "title": "UV-fényben világít", "words": ["Tonik", "Skorpió", "Bankjegy", "Vazelin"] },
      { "level": 3, "title": "Fénytörés kell hozzá", "words": ["Szivárvány", "Délibáb", "Nagyító", "Szemüveg"] },
      { "level": 4, "title": "A szem részei", "words": ["Csap", "Pálcika", "Sárgafolt", "Üvegtest"] }
    ]
  },
  {
    "id": "rsz-044",
    "start": "2026-11-05",
    "groups": [
      { "level": 1, "title": "Tésztaformák", "words": ["Masni", "Cső", "Spirál", "Kagyló"] },
      { "level": 2, "title": "A kerékpár részei", "words": ["Küllő", "Agy", "Sárvédő", "Csengő"] },
      { "level": 3, "title": "Kicsit radioaktív", "words": ["Banán", "Gránit", "Cigaretta", "Uránüveg"], "note": "A banán kálium-40-et, a dohány polónium-210-et, a gránit uránt és tóriumot tartalmaz" },
      { "level": 4, "title": "Nem összetett szó, mégis két szóra bontható", "words": ["Törtető", "Tolvaj", "Tesó", "Sóhaj"], "note": "tör+tető, tol+vaj, te+só, só+haj" }
    ]
  },
  {
    "id": "rsz-045",
    "start": "2026-11-06",
    "groups": [
      { "level": 1, "title": "Énekhangok", "words": ["Szoprán", "Alt", "Tenor", "Basszus"] },
      { "level": 2, "title": "Szavak a Himnuszból", "words": ["Kar", "Sors", "Nép", "Múlt"] },
      { "level": 3, "title": "A hegedű részei", "words": ["Nyak", "Fogólap", "Lélek", "Húrtartó"] },
      { "level": 4, "title": "Kúpszeletek", "words": ["Kör", "Ellipszis", "Parabola", "Hiperbola"] }
    ]
  },
  {
    "id": "rsz-046",
    "start": "2026-11-07",
    "groups": [
      { "level": 1, "title": "Frizurák", "words": ["Konty", "Copf", "Irokéz", "Raszta"] },
      { "level": 2, "title": "A PÉNZ szlengben", "words": ["Lé", "Guba", "Dohány", "Lóvé"] },
      { "level": 3, "title": "Botanikailag bogyó", "words": ["Paprika", "Avokádó", "Kivi", "Szőlő"] },
      { "level": 4, "title": "Botanikailag fű", "words": ["Bambusz", "Nád", "Rizs", "Kukorica"] }
    ]
  },
  {
    "id": "rsz-047",
    "start": "2026-11-08",
    "groups": [
      { "level": 1, "title": "Tornaszerek", "words": ["Ló", "Korlát", "Nyújtó", "Talaj"] },
      { "level": 2, "title": "A rendi társadalom rétegei", "words": ["Jobbágy", "Zsellér", "Nemes", "Polgár"] },
      { "level": 3, "title": "A magyar koronázási jelvények", "words": ["Jogar", "Palást", "Kard", "Országalma"] },
      { "level": 4, "title": "Valaha higanyt tartalmazott", "words": ["Lázmérő", "Fénycső", "Fogtömés", "Barométer"] }
    ]
  },
  {
    "id": "rsz-048",
    "start": "2026-11-09",
    "groups": [
      { "level": 1, "title": "Festészeti technikák", "words": ["Freskó", "Tempera", "Pasztell", "Olaj"] },
      { "level": 2, "title": "Hajszálcsövesség", "words": ["Kanóc", "Szivacs", "Töltőtoll", "Itatóspapír"] },
      { "level": 3, "title": "Szublimál", "words": ["Szárazjég", "Naftalin", "Jód", "Kámfor"] },
      { "level": 4, "title": "Egyiptomi csapások", "words": ["Béka", "Sáska", "Jégeső", "Sötétség"] }
    ]
  },
  {
    "id": "rsz-049",
    "start": "2026-11-10",
    "groups": [
      { "level": 1, "title": "Mondatrészek", "words": ["Alany", "Tárgy", "Jelző", "Határozó"] },
      { "level": 2, "title": "Helynévből lett köznév", "words": ["Bikini", "Majonéz", "Konyak", "Hamburger"], "note": "Bikini-atoll, Mahón (Menorca), Cognac, Hamburg" },
      { "level": 3, "title": "Labdarúgóposztok", "words": ["Bekk", "Szélső", "Center", "Söprögető"] },
      { "level": 4, "title": "Mikrohullámmal működik", "words": ["Radar", "Wifi", "GPS", "Mobil"] }
    ]
  },
  {
    "id": "rsz-050",
    "start": "2026-11-11",
    "groups": [
      { "level": 1, "title": "Textilminták", "words": ["Csíkos", "Halszálka", "Leopárd", "Skót"] },
      { "level": 2, "title": "A szív részei", "words": ["Pitvar", "Kamra", "Billentyű", "Sövény"] },
      { "level": 3, "title": "Tükör van benne", "words": ["Periszkóp", "Diszkógömb", "Lézer", "Fodrászat"] },
      { "level": 4, "title": "Pásztorok", "words": ["Juhász", "Kanász", "Csikós", "Bojtár"] }
    ]
  },
  {
    "id": "rsz-051",
    "start": "2026-11-12",
    "groups": [
      { "level": 1, "title": "Csapadékfajták", "words": ["Dara", "Zúzmara", "Harmat", "Zápor"] },
      { "level": 2, "title": "Ultrahangot használ", "words": ["Denevér", "Delfin", "Kutyasíp", "Szonár"] },
      { "level": 3, "title": "Kémiailag sók", "words": ["Gipsz", "Márvány", "Hipó", "Szalalkáli"] },
      { "level": 4, "title": "Erjesztéssel készül", "words": ["Kakaóbab", "Szalámi", "Ecet", "Kenyér"] }
    ]
  },
  {
    "id": "rsz-052",
    "start": "2026-11-13",
    "groups": [
      { "level": 1, "title": "SI-előtagok", "words": ["Deka", "Mega", "Nano", "Giga"] },
      { "level": 2, "title": "Ótörök jövevényszavak", "words": ["Alma", "Tükör", "Kecske", "Gyertya"] },
      { "level": 3, "title": "Személynévből lett köznév", "words": ["Szendvics", "Nikotin", "Szaxofon", "Dízel"], "note": "Sandwich grófja, Jean Nicot, Adolphe Sax, Rudolf Diesel" },
      { "level": 4, "title": "A zongora részei", "words": ["Pedál", "Kalapács", "Tompító", "Fedél"] }
    ]
  },
  {
    "id": "rsz-053",
    "start": "2026-11-14",
    "groups": [
      { "level": 1, "title": "Kétéltűek", "words": ["Gőte", "Unka", "Varangy", "Ásóbéka"] },
      { "level": 2, "title": "Véletlenül fedezték fel", "words": ["Teflon", "Szacharin", "Viagra", "Röntgen"] },
      { "level": 3, "title": "Az ókori világ hét csodája", "words": ["Piramis", "Kolosszus", "Mauzóleum", "Függőkert"] },
      { "level": 4, "title": "Shakespeare-darabok", "words": ["Vízkereszt", "Ahogy tetszik", "Szeget szeggel", "Téli rege"] }
    ]
  },
  {
    "id": "rsz-054",
    "start": "2026-11-15",
    "groups": [
      { "level": 1, "title": "Latin-amerikai versenytáncok", "words": ["Szamba", "Rumba", "Csacsacsa", "Paso doble"] },
      { "level": 2, "title": "Ötvözetek", "words": ["Bronz", "Sárgaréz", "Acél", "Alpakka"] },
      { "level": 3, "title": "Holdak a Naprendszerben", "words": ["Io", "Európa", "Titán", "Triton"] },
      { "level": 4, "title": "Királyaink mellékneve", "words": ["Könyves", "Vak", "Kun", "Nagy"], "note": "Könyves Kálmán, Vak Béla, Kun László, Nagy Lajos" }
    ]
  },
  {
    "id": "rsz-055",
    "start": "2026-11-16",
    "groups": [
      { "level": 1, "title": "Koktélok", "words": ["Mimóza", "Bellini", "Hugo", "Manhattan"] },
      { "level": 2, "title": "Tempójelzések", "words": ["Vivace", "Andante", "Largo", "Presto"] },
      { "level": 3, "title": "Szelek", "words": ["Bóra", "Főn", "Misztrál", "Passzát"] },
      { "level": 4, "title": "Magyar bulvárlapok", "words": ["Blikk", "Bors", "Ripost", "Story"] }
    ]
  },
  {
    "id": "rsz-056",
    "start": "2026-11-17",
    "groups": [
      { "level": 1, "title": "Macskafajták", "words": ["Szfinx", "Ragdoll", "Bengáli", "Abesszin"] },
      { "level": 2, "title": "Teák", "words": ["Assam", "Matcha", "Oolong", "Earl Grey"] },
      { "level": 3, "title": "Megesszük a virágát", "words": ["Brokkoli", "Articsóka", "Szegfűszeg", "Sáfrány"] },
      { "level": 4, "title": "Országok régi neve", "words": ["Perzsia", "Sziám", "Burma", "Kampucsea"], "note": "Irán, Thaiföld, Mianmar, Kambodzsa" }
    ]
  },
  {
    "id": "rsz-057",
    "start": "2026-11-18",
    "groups": [
      { "level": 1, "title": "Építészeti stílusok", "words": ["Barokk", "Rokokó", "Gótika", "Bauhaus"] },
      { "level": 2, "title": "Zselatin van benne", "words": ["Gumimaci", "Pillecukor", "Kocsonya", "Panna cotta"] },
      { "level": 3, "title": "Arany János balladái", "words": ["Ágnes asszony", "Vörös Rébék", "Bor vitéz", "Hídavatás"] },
      { "level": 4, "title": "Szlengben: nagyon jó", "words": ["Zsír", "Állat", "Atom", "Brutál"] }
    ]
  },
  {
    "id": "rsz-058",
    "start": "2026-11-19",
    "groups": [
      { "level": 1, "title": "Gyógynövények", "words": ["Cickafark", "Zsálya", "Kamilla", "Orbáncfű"] },
      { "level": 2, "title": "Bibliai könyvek", "words": ["Teremtés", "Kivonulás", "Számok", "Bírák"], "note": "Mózes 1., 2. és 4. könyve, valamint a Bírák könyve, katolikus nevükön" },
      { "level": 3, "title": "Mesterséges nyelvek", "words": ["Eszperantó", "Klingon", "Volapük", "Ido"] },
      { "level": 4, "title": "Sakkmegnyitások", "words": ["Szicíliai", "Spanyol", "Holland", "Skandináv"] }
    ]
  },
  {
    "id": "rsz-059",
    "start": "2026-11-20",
    "groups": [
      { "level": 1, "title": "Teniszkifejezések", "words": ["Ász", "Röpte", "Lob", "Tenyeres"] },
      { "level": 2, "title": "Nem newtoni folyadékok", "words": ["Ketchup", "Fogkrém", "Futóhomok", "Vér"], "note": "Nyomásra vagy rázásra megváltozik a folyósságuk" },
      { "level": 3, "title": "Oscar-díjas magyar filmek", "words": ["Mephisto", "Saul fia", "Mindenki", "A légy"] },
      { "level": 4, "title": "A népviselet darabjai", "words": ["Szűr", "Párta", "Ködmön", "Pruszlik"] }
    ]
  },
  {
    "id": "rsz-060",
    "start": "2026-11-21",
    "groups": [
      { "level": 1, "title": "Disznótoron kerül az asztalra", "words": ["Hurka", "Kolbász", "Tepertő", "Orjaleves"] },
      { "level": 2, "title": "Cukrászdai sütemények", "words": ["Lúdláb", "Indiáner", "Kardinális", "Minyon"] },
      { "level": 3, "title": "Egyházi tisztségek", "words": ["Bíboros", "Érsek", "Apát", "Prépost"] },
      { "level": 4, "title": "Budapesti gyógyfürdők", "words": ["Rudas", "Király", "Lukács", "Dandár"] }
    ]
  },
  {
    "id": "rsz-061",
    "start": "2026-11-22",
    "groups": [
      { "level": 1, "title": "Téli álmot alszik", "words": ["Sün", "Mormota", "Pele", "Ürge"] },
      { "level": 2, "title": "Szláv jövevényszavak", "words": ["Asztal", "Ablak", "Szilva", "Szerda"] },
      { "level": 3, "title": "Magyar eurovíziós dalok", "words": ["Kedvesem", "Origo", "Viszlát nyár", "Az én apám"] },
      { "level": 4, "title": "Görög betűk", "words": ["Delta", "Mű", "Ró", "Kappa"] }
    ]
  },
  {
    "id": "rsz-062",
    "start": "2026-11-23",
    "groups": [
      { "level": 1, "title": "Kőzetek", "words": ["Bazalt", "Tufa", "Pala", "Andezit"] },
      { "level": 2, "title": "Mágnes van benne", "words": ["Hangszóró", "Iránytű", "Bankkártya", "Hűtőajtó"] },
      { "level": 3, "title": "Móricz Zsigmond művei", "words": ["Rokonok", "Barbárok", "Hét krajcár", "Úri muri"] },
      { "level": 4, "title": "Lószínek", "words": ["Pej", "Deres", "Fakó", "Sárga"], "note": "A sárga ló vörösesbarna, a pej barna fekete sörénnyel" }
    ]
  },
  {
    "id": "rsz-063",
    "start": "2026-11-24",
    "groups": [
      { "level": 1, "title": "A kosárlabdában", "words": ["Palánk", "Gyűrű", "Zsákolás", "Lepattanó"] },
      { "level": 2, "title": "Pókerkezek", "words": ["Pár", "Drill", "Sor", "Full"] },
      { "level": 3, "title": "Budapesti városrészek nevének eleje", "words": ["Angyal", "Rózsa", "Sas", "Csillag"], "note": "Angyalföld, Rózsadomb, Sashegy, Csillaghegy" },
      { "level": 4, "title": "Magánhangzói: i, á", "words": ["Virág", "Király", "Szilánk", "Pisztráng"] }
    ]
  },
  {
    "id": "rsz-064",
    "start": "2026-11-25",
    "groups": [
      { "level": 1, "title": "Kifejezések a vívásban", "words": ["Tőr", "Asszó", "Páston", "Találat"] },
      { "level": 2, "title": "Magyar fesztiválok", "words": ["Sziget", "Strand", "Campus", "Ozora"] },
      { "level": 3, "title": "Amerikából származik", "words": ["Pulyka", "Krumpli", "Kakaó", "Napraforgó"] },
      { "level": 4, "title": "Disney-mesék jellegzetes tárgyai", "words": ["Alma", "Üvegcipő", "Orsó", "Lámpa"], "note": "Hófehérke, Hamupipőke, Csipkerózsika, Aladdin" }
    ]
  },
  {
    "id": "rsz-065",
    "start": "2026-11-26",
    "groups": [
      { "level": 1, "title": "Pókszabásúak", "words": ["Kullancs", "Atka", "Skorpió", "Kaszáspók"] },
      { "level": 2, "title": "Fröccsök", "words": ["Házmester", "Maflás", "Krúdy", "Hosszúlépés"] },
      { "level": 3, "title": "Fagylaltízek", "words": ["Puncs", "Pisztácia", "Kókusz", "Vanília"] },
      { "level": 4, "title": "Üvegben tartjuk", "words": ["Befőtt", "Parfüm", "Tinta", "Méz"] }
    ]
  },
  {
    "id": "rsz-066",
    "start": "2026-11-27",
    "groups": [
      { "level": 1, "title": "Magyar egész estés rajzfilmek", "words": ["Macskafogó", "Szaffi", "Vuk", "Lúdas Matyi"] },
      { "level": 2, "title": "A vasútnál", "words": ["Sorompó", "Talpfa", "Bakter", "Kalauz"] },
      { "level": 3, "title": "Népszokások", "words": ["Busójárás", "Regölés", "Luca széke", "Kiszebáb"] },
      { "level": 4, "title": "A ROSSZ rokon értelmű szavai", "words": ["Gatya", "Gáz", "Béna", "Vacak"] }
    ]
  },
  {
    "id": "rsz-067",
    "start": "2026-11-28",
    "groups": [
      { "level": 1, "title": "Kifejezések a fényképezésben", "words": ["Rekesz", "Vaku", "Objektív", "Záridő"] },
      { "level": 2, "title": "A borkészítés szavai", "words": ["Must", "Seprő", "Cefre", "Aszú"] },
      { "level": 3, "title": "Valaha olimpiai szám volt", "words": ["Kötélhúzás", "Póló", "Krikett", "Festészet"], "note": "1900 és 1948 között; a festészet a művészeti versenyek része volt" },
      { "level": 4, "title": "A RENDŐR szlengben", "words": ["Zsaru", "Kopó", "Fakabát", "Hekus"] }
    ]
  },
  {
    "id": "rsz-068",
    "start": "2026-11-29",
    "groups": [
      { "level": 1, "title": "A ló járásmódjai", "words": ["Lépés", "Ügetés", "Vágta", "Poroszkálás"] },
      { "level": 2, "title": "Ultibemondások", "words": ["Betli", "Parti", "Ulti", "Négy ász"] },
      { "level": 3, "title": "Sírunk tőle", "words": ["Hagyma", "Szomorú film", "Gyász", "Könnygáz"] },
      { "level": 4, "title": "A sejt részei", "words": ["Mag", "Fal", "Riboszóma", "Vakuólum"] }
    ]
  },
  {
    "id": "rsz-069",
    "start": "2026-11-30",
    "groups": [
      { "level": 1, "title": "Operák", "words": ["Carmen", "Bánk bán", "Aida", "Traviata"] },
      { "level": 2, "title": "Igekötők", "words": ["Vissza", "Ki", "Ide", "Szét"] },
      { "level": 3, "title": "Rugó van benne", "words": ["Egérfogó", "Tűzőgép", "Trambulin", "Ruhacsipesz"] },
      { "level": 4, "title": "Sakk-kifejezések", "words": ["Patt", "Gambit", "Sáncolás", "Remi"] }
    ]
  },
  {
    "id": "rsz-070",
    "start": "2026-12-01",
    "groups": [
      { "level": 1, "title": "Őshonos magyar állatfajták", "words": ["Mangalica", "Racka", "Cigája", "Mudi"] },
      { "level": 2, "title": "Azahriah-dalok", "words": ["Mind1", "Várnék", "Rét", "Pannónia"] },
      { "level": 3, "title": "A gyökerét esszük", "words": ["Répa", "Torma", "Cékla", "Batáta"] },
      { "level": 4, "title": "Karácsonyi sütemények", "words": ["Bejgli", "Zserbó", "Linzer", "Mézeskalács"] }
    ]
  },
  {
    "id": "rsz-071",
    "start": "2026-12-02",
    "groups": [
      { "level": 1, "title": "Magyar valóságshow-k", "words": ["Való Világ", "Nyerő Páros", "Ázsia Expressz", "Exatlon"] },
      { "level": 2, "title": "A Duna mellékfolyói", "words": ["Vág", "Száva", "Inn", "Ipoly"] },
      { "level": 3, "title": "Programozási nyelvek", "words": ["Python", "Java", "R", "Swift"] },
      { "level": 4, "title": "Hím állatok neve", "words": ["Kan", "Bak", "Gácsér", "Kandúr"], "note": "kan = hím disznó, bak = hím kecske, gácsér = hím kacsa, kandúr = hím macska" }
    ]
  },
  {
    "id": "rsz-072",
    "start": "2026-12-03",
    "groups": [
      { "level": 1, "title": "A forintbankjegyek arcai", "words": ["Rákóczi", "Mátyás", "Bethlen", "Deák"] },
      { "level": 2, "title": "Gyerekkori fertőző betegségek", "words": ["Mumpsz", "Kanyaró", "Rubeola", "Skarlát"] },
      { "level": 3, "title": "Tojás kell hozzá", "words": ["Habcsók", "Piskóta", "Carbonara", "Panír"] },
      { "level": 4, "title": "Tájnyelvi zöldségnevek", "words": ["Pityóka", "Paszuly", "Murok", "Kolompér"], "note": "pityóka, kolompér = krumpli; paszuly = bab; murok = sárgarépa" }
    ]
  },
  {
    "id": "rsz-073",
    "start": "2026-12-04",
    "groups": [
      { "level": 1, "title": "Sertéshúsrészek", "words": ["Tarja", "Karaj", "Dagadó", "Csülök"] },
      { "level": 2, "title": "Kereke van", "words": ["Talicska", "Görkorcsolya", "Irodaszék", "Babakocsi"] },
      { "level": 3, "title": "Egyházi zenei műfajok", "words": ["Mise", "Passió", "Rekviem", "Oratórium"] },
      { "level": 4, "title": "Szabó Magda regényei", "words": ["Freskó", "Abigél", "Für Elise", "Pilátus"] }
    ]
  },
  {
    "id": "rsz-074",
    "start": "2026-12-05",
    "groups": [
      { "level": 1, "title": "Magyar tésztafélék", "words": ["Tarhonya", "Csipetke", "Nokedli", "Lebbencs"] },
      { "level": 2, "title": "Nevezetes magyar csaták", "words": ["Mohács", "Muhi", "Pákozd", "Segesvár"], "note": "Muhi 1241, Mohács 1526, Pákozd 1848, Segesvár 1849" },
      { "level": 3, "title": "Égitestek", "words": ["Vörös óriás", "Pulzár", "Üstökös", "Kisbolygó"] },
      { "level": 4, "title": "Csontok", "words": ["Üllő", "Kengyel", "Borda", "Lapocka"], "note": "Az üllő és a kengyel a középfülben, a lapocka a vállban van" }
    ]
  },
  {
    "id": "rsz-075",
    "start": "2026-12-06",
    "groups": [
      { "level": 1, "title": "A mikuláscsomagban", "words": ["Virgács", "Mandarin", "Dió", "Mogyoró"] },
      { "level": 2, "title": "Görög mitológiai szörnyek", "words": ["Hidra", "Kerberosz", "Küklopsz", "Medúza"] },
      { "level": 3, "title": "Szikrát ad", "words": ["Csillagszóró", "Öngyújtó", "Kovakő", "Flex"] },
      { "level": 4, "title": "Klasszikus magyar márkák", "words": ["Ikarus", "Lehel", "Csepel", "Tungsram"], "note": "Ikarus busz, Lehel hűtő, Csepel kerékpár, Tungsram izzó" }
    ]
  },
  {
    "id": "rsz-076",
    "start": "2026-12-07",
    "groups": [
      { "level": 1, "title": "Ragadozó madarak", "words": ["Sólyom", "Ölyv", "Héja", "Vércse"] },
      { "level": 2, "title": "Hormonok", "words": ["Inzulin", "Kortizol", "Ösztrogén", "Adrenalin"] },
      { "level": 3, "title": "Nemzeti zászlón látható", "words": ["Juharlevél", "Cédrus", "Félhold", "Kereszt"], "note": "Kanada, Libanon, Törökország, Svájc" },
      { "level": 4, "title": "Kosztolányi Dezső művei", "words": ["Pacsirta", "Édes Anna", "Számadás", "Mák"] }
    ]
  },
  {
    "id": "rsz-077",
    "start": "2026-12-08",
    "groups": [
      { "level": 1, "title": "Fejfedők", "words": ["Kucsma", "Turbán", "Barett", "Sombrero"] },
      { "level": 2, "title": "Autóalkatrészek", "words": ["Gyertya", "Kuplung", "Szivató", "Kardán"] },
      { "level": 3, "title": "Ütemesen ver vagy kattog", "words": ["Metronóm", "Falióra", "Szív", "Vonat"] },
      { "level": 4, "title": "A méhkaptárban található", "words": ["Anya", "Here", "Dolgozó", "Lép"], "note": "Anya = méhkirálynő, here = hím méh, lép = viaszsejtek lapja" }
    ]
  },
  {
    "id": "rsz-078",
    "start": "2026-12-09",
    "groups": [
      { "level": 1, "title": "Bútorok", "words": ["Komód", "Sifonér", "Vitrin", "Rekamié"], "note": "A rekamié kárpitozott heverő" },
      { "level": 2, "title": "Puhatestűek", "words": ["Polip", "Tintahal", "Osztriga", "Nautilusz"] },
      { "level": 3, "title": "Grafikai technikák", "words": ["Rézkarc", "Fametszet", "Kőnyomat", "Akvatinta"], "note": "A kőnyomat más néven litográfia" },
      { "level": 4, "title": "A HAZUGSÁG rokon értelmű szavai", "words": ["Kamu", "Blöff", "Kacsa", "Füllentés"], "note": "Kacsa = álhír" }
    ]
  },
  {
    "id": "rsz-079",
    "start": "2026-12-10",
    "groups": [
      { "level": 1, "title": "Téli olimpiai sportágak", "words": ["Curling", "Biatlon", "Szkeleton", "Bob"] },
      { "level": 2, "title": "Táblás játékok", "words": ["Dáma", "Malom", "Halma", "Ostábla"] },
      { "level": 3, "title": "Természetes festékanyagok", "words": ["Indigó", "Henna", "Kurkuma", "Bíbor"], "note": "Az indigó kék, a kurkuma sárga, a bíbort tengeri csigából nyerték" },
      { "level": 4, "title": "Mátyás királyhoz kötődik", "words": ["Holló", "Corvina", "Beatrix", "Fekete sereg"] }
    ]
  },
  {
    "id": "rsz-080",
    "start": "2026-12-11",
    "groups": [
      { "level": 1, "title": "Gabonafélék", "words": ["Árpa", "Rozs", "Köles", "Tönköly"], "note": "A tönköly ősi búzafajta" },
      { "level": 2, "title": "Röplabdaposztok", "words": ["Feladó", "Liberó", "Átlós", "Ütő"] },
      { "level": 3, "title": "Fertőtlenítésre használják", "words": ["Klór", "Ezüst", "Ózon", "Alkohol"] },
      { "level": 4, "title": "Az Egri csillagok szereplői", "words": ["Dobó", "Hegedűs", "Cecey", "Mekcsey"], "note": "Dobó István, Hegedűs hadnagy, Cecey Péter, Mekcsey István" }
    ]
  },
  {
    "id": "rsz-081",
    "start": "2026-12-12",
    "groups": [
      { "level": 1, "title": "Tengeri emlősök", "words": ["Bálna", "Fóka", "Rozmár", "Lamantin"] },
      { "level": 2, "title": "Magyar tévésorozatok", "words": ["Szomszédok", "Aranyélet", "Mintaapák", "Jóban Rosszban"] },
      { "level": 3, "title": "Szinte tisztán szénből áll", "words": ["Gyémánt", "Grafit", "Korom", "Antracit"] },
      { "level": 4, "title": "Gyorsabb a hangnál", "words": ["Ostor", "Concorde", "Meteor", "Űrsikló"], "note": "Az ostor hegye csattanáskor átlépi a hangsebességet" }
    ]
  },
  {
    "id": "rsz-082",
    "start": "2026-12-13",
    "groups": [
      { "level": 1, "title": "Ütőhangszerek", "words": ["Cintányér", "Üstdob", "Csörgő", "Xilofon"] },
      { "level": 2, "title": "Budapesti focicsapatok", "words": ["Honvéd", "Vasas", "Újpest", "Fradi"], "note": "Fradi = Ferencváros" },
      { "level": 3, "title": "Hüvelyesek", "words": ["Szója", "Lucerna", "Akác", "Lóhere"] },
      { "level": 4, "title": "Hatszög alakú", "words": ["Méhsejt", "Hópehely", "Ceruza", "Csavaranya"] }
    ]
  },
  {
    "id": "rsz-083",
    "start": "2026-12-14",
    "groups": [
      { "level": 1, "title": "Lábbelik", "words": ["Bakancs", "Papucs", "Mokaszin", "Szandál"] },
      { "level": 2, "title": "A háztetőn található", "words": ["Kémény", "Cserép", "Eresz", "Antenna"] },
      { "level": 3, "title": "Tőzsdei kifejezések", "words": ["Bika", "Medve", "Osztalék", "Részvény"], "note": "Bika = emelkedő, medve = eső piac" },
      { "level": 4, "title": "Elhárító mechanizmusok a pszichológiában", "words": ["Elfojtás", "Tagadás", "Projekció", "Regresszió"], "note": "A projekció kivetítés, a regresszió visszalépés egy korábbi fejlődési szintre" }
    ]
  },
  {
    "id": "rsz-084",
    "start": "2026-12-15",
    "groups": [
      { "level": 1, "title": "Hajótípusok", "words": ["Fregatt", "Uszály", "Komp", "Jacht"] },
      { "level": 2, "title": "A vár részei", "words": ["Lőrés", "Felvonóhíd", "Vizesárok", "Tömlöc"], "note": "A tömlöc a vár börtöne" },
      { "level": 3, "title": "Ott maradt a Holdon", "words": ["Golflabda", "Zászló", "Holdjáró", "Családi fotó"], "note": "Shepard golflabdái (Apollo-14), Charlie Duke családi fotója (Apollo-16), holdjárók (Apollo-15-17), zászlók" },
      { "level": 4, "title": "Kifejezések az ökölvívásban", "words": ["Horog", "Gong", "Szorító", "Kiütés"], "note": "A szorító a ring magyar neve" }
    ]
  },
  {
    "id": "rsz-085",
    "start": "2026-12-16",
    "groups": [
      { "level": 1, "title": "Szigetországok", "words": ["Málta", "Ciprus", "Izland", "Japán"] },
      { "level": 2, "title": "Laboratóriumi eszközök", "words": ["Lombik", "Pipetta", "Kémcső", "Mozsár"] },
      { "level": 3, "title": "Szerencsét hoz a néphit szerint", "words": ["Patkó", "Kéményseprő", "Katica", "Malac"] },
      { "level": 4, "title": "A Szerencsejáték Zrt. játékai", "words": ["Joker", "Luxor", "Kenó", "Puttó"] }
    ]
  },
  {
    "id": "rsz-086",
    "start": "2026-12-17",
    "groups": [
      { "level": 1, "title": "Hagyományos gyerekjátékok", "words": ["Ipiapacs", "Méta", "Gumizás", "Gombfoci"], "note": "A méta ütős-futós labdajáték, az ipiapacs a bújócska egyik változata" },
      { "level": 2, "title": "Az úttesten található", "words": ["Zebra", "Fekvőrendőr", "Padka", "Kátyú"], "note": "A fekvőrendőr sebességcsökkentő küszöb, a padka az úttest széle" },
      { "level": 3, "title": "Golyó van benne", "words": ["Spray", "Flipper", "Csapágy", "Lottógép"], "note": "A festékszórós flakonban keverőgolyó csörög" },
      { "level": 4, "title": "A körhöz kapcsolódó mértani fogalmak", "words": ["Körgyűrű", "Szelő", "Érintő", "Húr"], "note": "A húr a kör két pontját összekötő szakasz, a szelő ugyanez egyenesként" }
    ]
  },
  {
    "id": "rsz-087",
    "start": "2026-12-18",
    "groups": [
      { "level": 1, "title": "Tornagyakorlatok", "words": ["Bukfenc", "Spárga", "Szaltó", "Kézenállás"] },
      { "level": 2, "title": "Úszik a vízen", "words": ["Habkő", "Parafa", "Jéghegy", "Gumikacsa"], "note": "A habkő vulkáni kőzet, annyi benne a légbuborék, hogy fennmarad a vízen" },
      { "level": 3, "title": "Pszichológiai hatások nevei", "words": ["Placebo", "Halo", "IKEA", "Bumeráng"], "note": "IKEA-hatás: jobban becsüljük, amit magunk raktunk össze; bumeránghatás: a meggyőzés épp az ellenkező véleményt erősíti" },
      { "level": 4, "title": "Szóelemek a nyelvtanban", "words": ["Tő", "Képző", "Jel", "Rag"], "note": "Pl. kert + ész + ek + et: tő, képző, jel, rag" }
    ]
  },
  {
    "id": "rsz-088",
    "start": "2026-12-19",
    "groups": [
      { "level": 1, "title": "Ékszerek", "words": ["Bross", "Medál", "Karkötő", "Diadém"], "note": "A diadém fejre tett ékes pánt" },
      { "level": 2, "title": "Csavarmenete van", "words": ["Izzó", "Satu", "Kotyogós", "Kupak"], "note": "Kotyogós = kotyogós kávéfőző" },
      { "level": 3, "title": "Kakukktojások: nem az, aminek a neve vagy a hírneve alapján hinnénk", "words": ["Plútó", "Fekete doboz", "Rút kiskacsa", "Panamakalap"], "note": "A Plútó törpebolygó, a fekete doboz narancssárga, a rút kiskacsa hattyú, a panamakalap Ecuadorban készül" },
      { "level": 4, "title": "Zenei formák", "words": ["Rondó", "Fúga", "Szvit", "Kánon"] }
    ]
  },
  {
    "id": "rsz-089",
    "start": "2026-12-20",
    "groups": [
      { "level": 1, "title": "A karácsonyi vásáron kapható", "words": ["Forralt bor", "Lángos", "Kürtős", "Sült gesztenye"] },
      { "level": 2, "title": "Az adventi koszorú gyertyáinak jelentése", "words": ["Hit", "Remény", "Öröm", "Szeretet"], "note": "A meggyújtás sorrendjében: hit, remény, öröm, szeretet" },
      { "level": 3, "title": "Olyan növények, amik télen is zöldek maradnak", "words": ["Tiszafa", "Puszpáng", "Magyal", "Fagyöngy"] },
      { "level": 4, "title": "Női keresztnevek", "words": ["Hajnal", "Szende", "Kincső", "Boglárka"] }
    ]
  },
  {
    "id": "rsz-090",
    "start": "2026-12-21",
    "groups": [
      { "level": 1, "title": "Báli táncok", "words": ["Keringő", "Polka", "Csárdás", "Palotás"] },
      { "level": 2, "title": "Savas kémhatású", "words": ["Citrom", "Kóla", "Joghurt", "Paradicsom"] },
      { "level": 3, "title": "Forintérmén látható vagy látható volt", "words": ["Kócsag", "Nőszirom", "Lánchíd", "Kikerics"], "note": "5 Ft: nagy kócsag, 20 Ft: magyar nőszirom, 200 Ft: Lánchíd, a megszűnt 2 Ft: magyar kikerics" },
      { "level": 4, "title": "Rímfajták", "words": ["Páros", "Ölelkező", "Bokor", "Asszonánc"], "note": "Páros: aabb, ölelkező: abba, bokorrím: aaaa, asszonánc: csak a magánhangzók csengenek össze" }
    ]
  },
  {
    "id": "rsz-091",
    "start": "2026-12-22",
    "groups": [
      { "level": 1, "title": "A kabát részei", "words": ["Gallér", "Hajtóka", "Ujj", "Kapucni"], "note": "A hajtóka a gallér alatti visszahajtott rész" },
      { "level": 2, "title": "Kutyavezényszavak", "words": ["Ül", "Lábhoz", "Fekszik", "Marad"] },
      { "level": 3, "title": "Mérgező növények", "words": ["Ricinus", "Leander", "Bürök", "Maszlag"], "note": "A bürök a foltos bürök, Szókratész mérge" },
      { "level": 4, "title": "Oszloprendek az építészetben", "words": ["Dór", "Jón", "Toszkán", "Korinthoszi"], "note": "A dór, a jón és a korinthoszi görög, a toszkán római oszloprend" }
    ]
  },
  {
    "id": "rsz-092",
    "start": "2026-12-23",
    "groups": [
      { "level": 1, "title": "Kifejezések a labdarúgásban", "words": ["Les", "Szöglet", "Bedobás", "Tizenegyes"] },
      { "level": 2, "title": "A repülőtéren", "words": ["Kifutó", "Terminál", "Poggyász", "Beszállás"] },
      { "level": 3, "title": "Fogaskerék van benne", "words": ["Kakukkos óra", "Kerékpár", "Kézi habverő", "Zenedoboz"] },
      { "level": 4, "title": "Ókori filozófiai iskolák", "words": ["Akadémia", "Lükeion", "Sztoa", "Kert"], "note": "Platón Akadémiája, Arisztotelész Lükeionja, Zénón Sztoája, Epikurosz Kertje" }
    ]
  },
  {
    "id": "rsz-093",
    "start": "2026-12-24",
    "groups": [
      { "level": 1, "title": "Karácsonyi énekek", "words": ["Mennyből az angyal", "Csendes éj", "Fel nagy örömre", "Pásztorok, pásztorok"] },
      { "level": 2, "title": "Karácsonyi filmek", "words": ["Igazából szerelem", "A Grincs", "Polar Expressz", "Reszkessetek, betörők!"] },
      { "level": 3, "title": "Angyali karok", "words": ["Szeráf", "Kerub", "Trónus", "Arkangyal"], "note": "Az égi hierarchia kilenc kara közül négy" },
      { "level": 4, "title": "Fenyőfajták", "words": ["Luc", "Duglász", "Jegenye", "Fekete"], "note": "Lucfenyő, duglászfenyő, jegenyefenyő, feketefenyő" }
    ]
  },
  {
    "id": "rsz-001",
    "start": "2026-12-25",
    "groups": [
      { "level": 1, "title": "Karácsonyfára kerül", "words": ["Gömb", "Csillag", "Angyalhaj", "Égősor"] },
      { "level": 2, "title": "Tárgyak a Reszkessetek, betörők!-ből", "words": ["Vasaló", "Tarantula", "Légpuska", "Festék"] },
      { "level": 3, "title": "Hangszerek, amik mást is jelentenek", "words": ["Orgona", "Duda", "Dob", "Kürt"] },
      { "level": 4, "title": "Amit fel lehet törni", "words": ["Dió", "Kód", "Jég", "Széf"] }
    ]
  },
  {
    "id": "rsz-094",
    "start": "2026-12-26",
    "groups": [
      { "level": 1, "title": "Szobanövények", "words": ["Fikusz", "Orchidea", "Anyósnyelv", "Kaktusz"] },
      { "level": 2, "title": "Állat állítja elő, mégsem étel", "words": ["Méhviasz", "Gyöngy", "Agancs", "Gyapjú"] },
      { "level": 3, "title": "Ókori római tisztségek", "words": ["Konzul", "Cenzor", "Diktátor", "Tribunus"] },
      { "level": 4, "title": "Több szóból összevont szavak", "words": ["Motel", "Szmog", "Pixel", "Modem"], "note": "Motel: motor + hotel; szmog: smoke + fog; pixel: picture + element; modem: modulátor + demodulátor" }
    ]
  },
  {
    "id": "rsz-095",
    "start": "2026-12-27",
    "groups": [
      { "level": 1, "title": "Hungarikumok", "words": ["Pick szalámi", "Unicum", "Tokaji aszú", "Herendi porcelán"] },
      { "level": 2, "title": "Kanóca van, azzal gyújtjuk meg", "words": ["Dinamit", "Petárda", "Mécses", "Olajlámpa"] },
      { "level": 3, "title": "Munkácsy Mihály festményei", "words": ["Ásító inas", "Siralomház", "Milton", "Golgota"], "note": "Teljes cím: A vak Milton" },
      { "level": 4, "title": "Híres hajók", "words": ["Titanic", "Bounty", "Beagle", "Fekete Gyöngy"], "note": "Beagle: Darwin hajója; Fekete Gyöngy: A Karib-tenger kalózai" }
    ]
  },
  {
    "id": "rsz-096",
    "start": "2026-12-28",
    "groups": [
      { "level": 1, "title": "Budapesti terek", "words": ["Széna", "Kálvin", "Hősök", "Bem"] },
      { "level": 2, "title": "A közepén lyuk van", "words": ["Mentőöv", "Hanglemez", "Alátét", "Kulcskarika"] },
      { "level": 3, "title": "Főváros, de nem az ország legnagyobb városa", "words": ["Canberra", "Ottawa", "Ankara", "Bern"] },
      { "level": 4, "title": "A mikroszkóp részei", "words": ["Okulár", "Revolver", "Tubus", "Kondenzor"] }
    ]
  },
  {
    "id": "rsz-097",
    "start": "2026-12-29",
    "groups": [
      { "level": 1, "title": "Magyar népdalok", "words": ["Tavaszi szél", "Kis kece lányom", "Érik a szőlő", "Megy a gőzös"] },
      { "level": 2, "title": "Tizenegyen játszanak egy csapatból a pályán", "words": ["Foci", "Krikett", "Gyeplabda", "Amerikai futball"] },
      { "level": 3, "title": "Kakukktojások: nem onnan származik, ahonnan a neve sugallja", "words": ["Hawaii pizza", "Arab számok", "Spanyolnátha", "Hollandi mártás"], "note": "A Hawaii pizzát Kanadában, a hollandi mártást Franciaországban találták ki, az arab számok Indiából erednek, a spanyolnátha nem Spanyolországból indult" },
      { "level": 4, "title": "Sörfajták", "words": ["Láger", "Porter", "Stout", "Pilseni"] }
    ]
  },
  {
    "id": "rsz-098",
    "start": "2026-12-30",
    "groups": [
      { "level": 1, "title": "Társasjátékok", "words": ["Activity", "Monopoly", "Dixit", "Rizikó"] },
      { "level": 2, "title": "Postai szolgáltatások", "words": ["Ajánlott", "Utánvét", "Expressz", "Poste restante"] },
      { "level": 3, "title": "A Rákóczi-szabadságharchoz kötődik", "words": ["Kuruc", "Labanc", "Ónod", "Rodostó"] },
      { "level": 4, "title": "Elektronikai alkatrészek", "words": ["Ellenállás", "Tekercs", "Relé", "Chip"] }
    ]
  },
  {
    "id": "rsz-099",
    "start": "2026-12-31",
    "groups": [
      { "level": 1, "title": "Szilveszter éjjelén", "words": ["Ólomöntés", "Pezsgő", "Tűzijáték", "Himnusz"] },
      { "level": 2, "title": "Ragacsos oldala van", "words": ["Bélyeg", "Sebtapasz", "Matrica", "Légypapír"] },
      { "level": 3, "title": "Naptárrendszerek", "words": ["Gergely", "Julián", "Maja", "Kínai"] },
      { "level": 4, "title": "Tizenkettő van belőle (a hagyomány szerint)", "words": ["Apostol", "Hónap", "Csillagjegy", "Dühös ember"], "note": "A Tizenkét dühös ember a filmklasszikus címe" }
    ]
  },
  {
    "id": "rsz-100",
    "start": "2027-01-01",
    "groups": [
      { "level": 1, "title": "Az ÚJ rokon értelmű szavai", "words": ["Friss", "Korszerű", "Modern", "Naprakész"] },
      { "level": 2, "title": "Újév napján kerülni kell a néphit szerint", "words": ["Szárnyas", "Mosás", "Sírás", "Veszekedés"], "note": "Aki szárnyast eszik, elkaparja a szerencséjét; ahogy az újév napja telik, úgy telik az egész év" },
      { "level": 3, "title": "Japánhoz kötődik", "words": ["Szusi", "Kimonó", "Szamuráj", "Origami"] },
      { "level": 4, "title": "Az újjászületés jelképei", "words": ["Főnix", "Lótusz", "Lepke", "Kígyó"] }
    ]
  },
  {
    "id": "rsz-101",
    "start": "2027-01-02",
    "groups": [
      { "level": 1, "title": "A moziban", "words": ["Vetítő", "Popcorn", "Előzetes", "Stáblista"] },
      { "level": 2, "title": "Az építkezésen", "words": ["Vakolat", "Állvány", "Malter", "Sitt"] },
      { "level": 3, "title": "Egyetemi kifejezések", "words": ["Index", "Szigorlat", "Kredit", "Kollokvium"] },
      { "level": 4, "title": "Állatcsoportok nevei", "words": ["Konda", "Ménes", "Raj", "Falka"] }
    ]
  },
  {
    "id": "rsz-102",
    "start": "2027-01-03",
    "groups": [
      { "level": 1, "title": "Sajtfajták", "words": ["Gouda", "Feta", "Camembert", "Ricotta"] },
      { "level": 2, "title": "Gyógyszerformák", "words": ["Drazsé", "Kapszula", "Szirup", "Tapasz"] },
      { "level": 3, "title": "Petőfi Sándor versei", "words": ["Az alföld", "A Tisza", "Fa leszek, ha...", "A puszta, télen"] },
      { "level": 4, "title": "Fejtörők és rejtvényjátékok", "words": ["Rébusz", "Szudoku", "Barkochba", "Akasztófa"] }
    ]
  }
];
