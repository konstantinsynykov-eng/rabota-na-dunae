window.DANUBE_PONTOONS = (function () {
  const rows = [];
  function add(p) {
    rows.push(Object.assign({
      id: p.id,
      city: p.city,
      name: p.name,
      bank: p.bank,
      km: p.km,
      kmValue: p.kmValue,
      lat: p.lat,
      lon: p.lon,
      landmarks: p.landmarks || "",
      operator: p.operator || "",
      country: p.country,
      waterway: p.waterway || "danube",
      notes: p.notes || "",
    }, p));
  }

  // Budapest — GPS and rkm from the public MAHART Ports catalogue (mahartports.hu).
  const vigado = [
    ["vigado-1", "Vigadó 1", "1646,9", 1646.9, 47.49900, 19.04621],
    ["vigado-1a", "Vigadó 1/A", "1646,85", 1646.85, 47.49833, 19.04647],
    ["vigado-2", "Vigadó 2", "1646,75", 1646.75, 47.49768, 19.04682],
    ["vigado-3", "Vigadó 3", "1646,7", 1646.7, 47.49694, 19.04711],
    ["vigado-3a", "Vigadó 3/A", "1646,65", 1646.65, 47.49651, 19.04743],
    ["vigado-4", "Vigadó 4", "1646,6", 1646.6, 47.49602, 19.04775],
    ["vigado-5", "Vigadó 5", "1646,5", 1646.5, 47.49531, 19.04814],
    ["vigado-5a", "Vigadó 5/A", "1646,45", 1646.45, 47.495482, 19.048055],
    ["vigado-6", "Vigadó 6", "1646,4", 1646.4, 47.49463, 19.04855],
  ];
  vigado.forEach(([id, name, km, kmValue, lat, lon]) => add({
    id, city: "Будапешт", name, bank: "ЛБ", km: "rkm " + km, kmValue, lat, lon, country: "HU",
    operator: "MAHART Ports",
    landmarks: "Jane Haining rakpart / Vigadó tér, Пешт, между Цепным мостом и мостом Эржебет",
  }));
  // User-specified group pin for Vigadó 1 / 4–11 search.
  add({
    id: "vigado-group", city: "Будапешт", name: "Vigadó tér · Vigadó 1 / 4–11", bank: "ЛБ",
    km: "rkm ~1646,5", kmValue: 1646.5, lat: 47.4955, lon: 19.0478, country: "HU",
    operator: "MAHART Ports",
    landmarks: "Jane Haining rakpart, между Цепным мостом (Széchenyi) и мостом Эржебет",
    notes: "Группа круизных понтонов Vigadó на пештской набережной.",
  });
  [["vigado-7", "Vigadó 7", 1646.35, 47.49410, 19.04890],
   ["vigado-8", "Vigadó 8", 1646.28, 47.49355, 19.04925],
   ["vigado-9", "Vigadó 9", 1646.20, 47.49300, 19.04960],
   ["vigado-10", "Vigadó 10", 1646.12, 47.49245, 19.04995],
   ["vigado-11", "Vigadó 11", 1646.05, 47.49190, 19.05030]].forEach(([id, name, kmValue, lat, lon]) => add({
    id, city: "Будапешт", name, bank: "ЛБ", km: "rkm ~" + String(kmValue).replace(".", ","), kmValue, lat, lon, country: "HU",
    operator: "MAHART Ports",
    landmarks: "Jane Haining rakpart / Vigadó tér, южнее Vigadó 6, к мосту Эржебет",
    notes: "Именная позиция группы Vigadó 4–11 для поиска; сверять фактическую расстановку на портале MAHART.",
  }));

  add({
    id: "belgrad-rakpart", city: "Будапешт", name: "Belgrád rakpart · MAHART International Port", bank: "ЛБ",
    km: "rkm ~1645,7", kmValue: 1645.7, lat: 47.48885, lon: 19.05294, country: "HU",
    operator: "MAHART Ports",
    landmarks: "Южнее моста Эржебет, Международный пассажирский порт, Belgrád rakpart",
  });
  for (let i = 1; i <= 9; i += 1) {
    const table = {
      1: [1645.9, 47.49056, 19.05126],
      2: [1645.8, 47.48958, 19.05213],
      3: [1645.7, 47.48885, 19.05294],
      4: [1645.6, 47.48844, 19.05386],
      5: [1645.5, 47.48791, 19.05483],
      6: [1645.2, 47.48578, 19.05741],
      7: [1645.05, 47.48493, 19.05837],
      8: [1644.61, 47.48241, 19.06204],
      9: [1644.44, 47.48132, 19.06358],
    }[i];
    add({
      id: "intl-" + i, city: "Будапешт", name: "International Pier " + i, bank: "ЛБ",
      km: "rkm " + String(table[0]).replace(".", ","), kmValue: table[0], lat: table[1], lon: table[2], country: "HU",
      operator: "MAHART Ports",
      landmarks: "Belgrád rakpart, южнее моста Эржебет, MAHART International Port",
    });
  }

  add({ id: "akademia", city: "Будапешт", name: "Akadémia 1", bank: "ЛБ", km: "rkm 1647,17", kmValue: 1647.17, lat: 47.50066, lon: 19.04566, country: "HU", operator: "MAHART Ports", landmarks: "Севернее Цепного моста, Академия наук, Pest" });
  add({ id: "akademia-2", city: "Будапешт", name: "Akadémia 2", bank: "ЛБ", km: "rkm ~1647,3", kmValue: 1647.3, lat: 47.50170, lon: 19.04530, country: "HU", operator: "MAHART Ports", landmarks: "Akadémia rakpart, между Цепным мостом и парламентом" });
  add({ id: "akademia-3", city: "Будапешт", name: "Akadémia 3", bank: "ЛБ", km: "rkm 1647,45", kmValue: 1647.45, lat: 47.50278, lon: 19.04500, country: "HU", operator: "MAHART Ports", landmarks: "Севернее Цепного моста, к парламенту" });
  add({ id: "parlament", city: "Будапешт", name: "Parlament", bank: "ЛБ", km: "rkm 1647,86", kmValue: 1647.86, lat: 47.51095, lon: 19.04568, country: "HU", operator: "MAHART Ports", landmarks: "Напротив здания парламента, Kossuth tér" });

  add({ id: "carl-lutz", city: "Будапешт", name: "Carl Lutz rakpart", bank: "ЛБ", km: "rkm ~1649,4", kmValue: 1649.4, lat: 47.51880, lon: 19.05040, country: "HU", operator: "MAHART Ports", landmarks: "XIII район, Carl Lutz rakpart, напротив острова Маргит" });
  add({ id: "szent-istvan-1", city: "Будапешт", name: "Szent István park 1", bank: "ЛБ", km: "rkm 1649,7", kmValue: 1649.7, lat: 47.52150, lon: 19.05163, country: "HU", operator: "MAHART Ports", landmarks: "XIII район, парк Святого Иштвана" });
  add({ id: "szent-istvan-2", city: "Будапешт", name: "Szent István park 2", bank: "ЛБ", km: "rkm 1649,8", kmValue: 1649.8, lat: 47.52045, lon: 19.05092, country: "HU", operator: "MAHART Ports", landmarks: "XIII район, Szent István park" });
  add({ id: "garam-1", city: "Будапешт", name: "Garam 1", bank: "ЛБ", km: "rkm 1649,9", kmValue: 1649.9, lat: 47.522472, lon: 19.052389, country: "HU", operator: "MAHART Ports", landmarks: "XIII район, Garam utca" });
  add({ id: "drava-2", city: "Будапешт", name: "Dráva utca / Dráva 2", bank: "ЛБ", km: "rkm 1650,0", kmValue: 1650.0, lat: 47.52679, lon: 19.05471, country: "HU", operator: "MAHART Ports", landmarks: "XIII район, Dráva utca" });

  add({ id: "batthyany-1", city: "Будапешт", name: "Batthyány tér 1", bank: "ПБ", km: "rkm 1647,86", kmValue: 1647.86, lat: 47.50647, lon: 19.03979, country: "HU", operator: "MAHART Ports", landmarks: "Буда, Batthyány tér, у метро M2, напротив парламента" });
  add({ id: "batthyany-2", city: "Будапешт", name: "Batthyány tér 2", bank: "ПБ", km: "rkm 1647,74", kmValue: 1647.74, lat: 47.50520, lon: 19.03983, country: "HU", operator: "MAHART Ports", landmarks: "Буда, Batthyány tér" });
  add({ id: "bem-ter-2", city: "Будапешт", name: "Bem tér 2", bank: "ПБ", km: "rkm ~1648,3", kmValue: 1648.3, lat: 47.512630, lon: 19.039905, country: "HU", operator: "MAHART Ports", landmarks: "Буда, Bem tér" });

  // Vienna
  add({ id: "vie-handelskai", city: "Вена", name: "Handelskai / Reichsbrücke", bank: "ПБ", km: "rkm 1929,0", kmValue: 1929.0, lat: 48.25076, lon: 16.39332, country: "AT", operator: "DDSG / Donau-Raum-Wien", landmarks: "Мост Reichsbrücke, Handelskai, метро U1" });
  add({ id: "vie-nussdorf", city: "Вена", name: "Nussdorf", bank: "ПБ", km: "rkm 1934,0", kmValue: 1934.0, lat: 48.28079, lon: 16.37159, country: "AT", operator: "Donau-Raum-Wien", landmarks: "Вход в Дунайский канал, Nussdorf" });

  // Passau — Lindau L1–L14 and Altstadt
  for (let i = 1; i <= 14; i += 1) {
    const t = (i - 1) / 13;
    const kmValue = 2223.0 - t * 2.0;
    add({
      id: "passau-l" + i, city: "Пассау", name: "Lindau L" + i, bank: "ЛБ",
      km: "rkm " + kmValue.toFixed(1).replace(".", ","), kmValue,
      lat: 48.5688 - t * 0.0065, lon: 13.4785 + t * 0.0120, country: "DE",
      operator: "Stadtwerke Passau",
      landmarks: "Lindau, левый берег ниже слияния Дуная, Инна и Ильца",
    });
  }
  add({ id: "passau-altstadt", city: "Пассау", name: "Fritz-Schäffer-Promenade / Altstadt", bank: "ПБ", km: "rkm 2225–2226", kmValue: 2225.5, lat: 48.5746, lon: 13.4688, country: "DE", operator: "Stadtwerke Passau", landmarks: "Старый город, Fritz-Schäffer-Promenade, правый берег" });
  add({ id: "passau-altstadt-2", city: "Пассау", name: "Altstadt Passau", bank: "ПБ", km: "rkm 2226,0", kmValue: 2226.0, lat: 48.5758, lon: 13.4662, country: "DE", operator: "Stadtwerke Passau", landmarks: "Альтштадт, у собора Св. Стефана" });

  // Bratislava
  add({ id: "bts-spap", city: "Братислава", name: "SPaP / LOD Personal Port", bank: "ЛБ", km: "rkm 1868,8", kmValue: 1868.8, lat: 48.1416, lon: 17.1188, country: "SK", operator: "SPaP / LOD", landmarks: "Пассажирский порт, Fajnorovo nábrežie, центр" });
  add({ id: "bts-huma", city: "Братислава", name: "HUMA pontoons", bank: "ЛБ", km: "rkm 1868,2", kmValue: 1868.2, lat: 48.1402, lon: 17.1245, country: "SK", operator: "LOD / HUMA", landmarks: "Круизные понтоны HUMA, левый берег ниже Старого моста" });
  add({ id: "bts-lod-2", city: "Братислава", name: "LOD Bratislava pontoon", bank: "ЛБ", km: "rkm 1869,0", kmValue: 1869.0, lat: 48.1448, lon: 17.13274, country: "SK", operator: "SPaP / LOD", landmarks: "Речной вокзал Братиславы" });

  // Belgrade, Bulgaria, Romania
  add({ id: "beg-sava", city: "Белград", name: "Savsko pristanište", bank: "ПБ", km: "км Савы 0,7", kmValue: 0.7, lat: 44.83495, lon: 20.45009, country: "RS", waterway: "sava", operator: "Port of Belgrade / Plovput", landmarks: "Савская набережная, 700 м от устья Савы, главный круизный терминал" });
  add({ id: "ruse-pax", city: "Русе", name: "Русе · пассажирский понтон", bank: "ПБ", km: "rkm 495,0", kmValue: 495.0, lat: 43.87055, lon: 25.93352, country: "BG", operator: "Port Complex Ruse", landmarks: "Центральная набережная Русе, Port Complex Ruse" });
  add({ id: "vidin-pax", city: "Видин", name: "Видин · пассажирский понтон", bank: "ПБ", km: "rkm 790,5", kmValue: 790.5, lat: 43.99474, lon: 22.88543, country: "BG", operator: "BPI / BG Ports", landmarks: "Набережная у крепости Баба Вида" });
  add({ id: "fetesti-pax", city: "Фетешти", name: "Fetești-Saligny", bank: "ЛБ", km: "км Борчи 42,6", kmValue: 42.6, lat: 44.4077, lon: 27.8689, country: "RO", waterway: "borcea", operator: "CN APDF Giurgiu", landmarks: "Пассажирский причал Fetești-Saligny, рукав Борча" });
  add({ id: "tulcea-pax", city: "Тулча", name: "Тулча · пассажирский понтон", bank: "ПБ", km: "NM 38,5", kmValue: 38.5, lat: 45.19489, lon: 28.97507, country: "RO", waterway: "sulina", operator: "CN APDM Galați", landmarks: "Набережная Faleza, ворота дельты" });
  add({ id: "sulina-pax", city: "Сулина", name: "Сулина · пассажирский понтон", bank: "ПБ", km: "NM 1–0", kmValue: 1.0, lat: 45.15661, lon: 29.66493, country: "RO", waterway: "sulina", operator: "CN APDM / AFDJ", landmarks: "Порт Сулина, выход в Чёрное море" });
  add({ id: "sfg-pax", city: "Сфынту-Георге", name: "Sfântu Gheorghe · круизный причал", bank: "ЛБ", km: "устье Георгиевского гирла", kmValue: null, lat: 44.91083, lon: 29.57578, country: "RO", waterway: "sf_gheorghe", operator: "Navrom Delta / APDM", landmarks: "Пассажирский причал в устье рукава Сфынту-Георге" });

  return rows;
})();
