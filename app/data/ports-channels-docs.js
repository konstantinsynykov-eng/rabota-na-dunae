// Порты и стоянки Дуная, информационные каналы 10 стран, офлайн-библиотека официальных PDF и визуальные знаки ОППД/ЕПСВВП

window.DANUBE_SCENES = [
  {
    id: "scene-iron-gates",
    title: "Ущелье Казане и Железные Ворота (Cazanele Dunării / Đerdap)",
    location: "rkm 974 – 965 · Сербия / Румыния",
    src: "assets/landscapes/iron_gates.jpg",
    author: "Встроенная коллекция «Работа на Дунае»",
    caption: "Самый глубокий (до 90 м) и узкий (150 м) каньон Дуная. Обязательный доклад по УКВ CH 16/10 и строгий режим расхождения."
  },
  {
    id: "scene-wachau",
    title: "Долина Вахау у Дюрнштайна (Wachau · Dürnstein)",
    location: "rkm 2009 · Австрия",
    src: "assets/landscapes/wachau_valley.jpg",
    author: "Встроенная коллекция «Работа на Дунае»",
    caption: "Свободнотекущий австрийский участок между Мельком и Кремсом: сильное течение, каменистые гряды и регулируемое расхождение крупных составов."
  },
  {
    id: "scene-budapest",
    title: "Вид из рулевой рубки на Будапешт в сумерках",
    location: "rkm 1647 · Венгрия",
    src: "assets/landscapes/budapest_dusk.jpg",
    author: "Встроенная коллекция «Работа на Дунае»",
    caption: "Проход центральных мостов Будапешта (Маргит, Сеченьи, Эржебет, Свободы): интенсивное пассажирское движение и вахта на УКВ CH 10 / 22."
  },
  {
    id: "scene-schloegen",
    title: "Шлёгенская петля (Schlögener Schlinge) — разворот на 180°",
    location: "rkm 2186 – 2183 · Верхний Дунай, Австрия",
    src: "assets/landscapes/schloegen_loop.jpg",
    author: "Встроенная коллекция «Работа на Дунае»",
    caption: "Классический крутой изгиб Верхнего Дуная в скальном каньоне: толкаемые составы заранее оповещают встречные суда на УКВ CH 10."
  },
  {
    id: "scene-passau",
    title: "Пассау — слияние трёх рек (Дунай, Инн и Ильц)",
    location: "rkm 2225,2 · Бавария, Германия",
    src: "assets/landscapes/passau_confluence.jpg",
    author: "Встроенная коллекция «Работа на Дунае»",
    caption: "Dreiflüsseeck: мощный подпор вод альпийского Инна меняет снос на выходе к пограничному бьефу Йохенштайн."
  },
  {
    id: "scene-delta",
    title: "Дельта Дуная и выход к Чёрному морю у Сулины",
    location: "Hm 0 / Mm 0 · Румыния, Дельта Дуная",
    src: "assets/landscapes/delta_sulina.jpg",
    author: "Встроенная коллекция «Работа на Дунае»",
    caption: "Завершение 2415-километрового речного пути: морской Сулинский канал (отсчёт в морских милях Mm), лоцманская проводка AFDJ и выход в Чёрное море."
  }
];

window.DANUBE_PORTS_HUB = [
  { id: "p-kelheim", name: "Кельхайм (Hafen Kelheim)", country: "DE", rkm: 2414.7, bank: "ЛБ", locode: "DEKEH", kind: "Грузовой / индустриальный", maxDraftM: 2.5, vhf: "18 / 10", services: ["water", "power", "cranes", "winter"], operator: "Hafen Kelheim / Bayernhafen", note: "Верхняя точка судоходного Дуная и вход в канал Майн — Дунай (MDK, габарит мостов на канале 6,00 м!)." },
  { id: "p-regensburg", name: "Регенсбург (bayernhafen Regensburg)", country: "DE", rkm: 2376.4, bank: "ПБ", locode: "DEREG", kind: "Крупный мультимодальный порт + убежище", maxDraftM: 2.7, vhf: "71 / 10", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "bayernhafen Gruppe", note: "Три портовых бассейна (Westhafen, Mittelhafen, Osthafen), контейнерный и тяжёлый кран, бункеровка ДТ, сдача подсланевых вод по CDNI, зимнее убежище." },
  { id: "p-straubing", name: "Штраубинг-Занд (Hafen Straubing-Sand)", country: "DE", rkm: 2311.3, bank: "ПБ", locode: "DESTR", kind: "Грузовой / агроиндустриальный", maxDraftM: 2.5, vhf: "10", services: ["water", "bilge", "power", "cranes", "winter"], operator: "Zweckverband Hafen Straubing-Sand", note: "Зерновые, биомасса, генеральные грузы, защищённый ковш от ледохода. Ниже до Вильсхофена — лимитирующий свободнотекущий участок!" },
  { id: "p-deggendorf", name: "Деггендорф (bayernhafen Deggendorf)", country: "DE", rkm: 2284.0, bank: "ЛБ", locode: "DEDEG", kind: "Грузовой / контейнерный / наливной", maxDraftM: 2.4, vhf: "10", services: ["bunker", "water", "power", "cranes", "winter"], operator: "bayernhafen Deggendorf", note: "Важный порт перед устьем Изара; контроль уровней по гидропосту Пфеллинг (Pegel Pfelling)." },
  { id: "p-passau", name: "Пассау (bayernhafen Passau-Schalding & Lindau)", country: "DE", rkm: 2233.0, bank: "ПБ/ЛБ", locode: "DEPAS", kind: "Грузовой (Schalding) + Круизный узел", maxDraftM: 2.6, vhf: "10 / 20", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "bayernhafen / Stadtwerke Passau", note: "Грузовой терминал Ro-Ro/тяжеловесы выше шлюза Кахлет (rkm 2233,5 ПБ); пассажирские причалы в Racklau, Altstadt и Lindau (rkm 2226–2223)." },
  { id: "p-linz", name: "Линц (Linz AG Hafen & voestalpine Werkshafen)", country: "AT", rkm: 2128.2, bank: "ПБ", locode: "ATLIN", kind: "Крупнейший индустриальный порт Верхнего Дуная + Верфь", maxDraftM: 2.7, vhf: "12 / 13", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "Linz AG Hafen / voestalpine", note: "Торговый, контейнерный и нефтеналивной бассейны (CH 12), металлургический ковш voestalpine (rkm 2127,2 CH 13), бункеровка, станция CDNI, рядом верфь ÖSWAG (rkm 2131,8)." },
  { id: "p-enns", name: "Энс (Ennshafen)", country: "AT", rkm: 2111.8, bank: "ПБ", locode: "ATENN", kind: "Мультимодальный / контейнерный", maxDraftM: 2.7, vhf: "71 / 10", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "Ennshafen OÖ / NÖ", note: "В устье реки Энс: современные причальные стенки, контейнерный терминал, зерновые силосы, зимний отстой." },
  { id: "p-krems", name: "Кремс (Hafen Krems)", country: "AT", rkm: 1998.0, bank: "ЛБ", locode: "ATKRE", kind: "Грузовой / сталь / удобрения + убежище", maxDraftM: 2.6, vhf: "13 / 10", services: ["water", "bilge", "power", "cranes", "winter"], operator: "Rhenus Donauhafen Krems", note: "На выходе из долины Вахау; крытый перегрузочный портал, зимнее укрытие. Пассажирский причал Кремс-Штайн выше на rkm 2003,5." },
  { id: "p-wien-freudenau", name: "Вена — Фройденау, Альберн и Лобау (Hafen Wien)", country: "AT", rkm: 1920.1, bank: "ПБ/ЛБ", locode: "ATVIE", kind: "Главный портовый узел Австрии (сухогрузный + наливной)", maxDraftM: 2.7, vhf: "11 / 18", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "Hafen Wien GmbH / OMV Lobau", note: "Три гавани: Freudenau (rkm 1920,1 ПБ — контейнеры, Ro-Ro, авто, зимний затон), Albern (rkm 1918,3 ПБ — зерно, стройматериалы), Lobau (rkm 1916,4 ЛБ — нефтепродукты ADN). Круизные понтоны у Reichsbrücke (rkm 1928–1930) и в Нуссдорфе." },
  { id: "p-bratislava", name: "Братислава (Port of Bratislava — Палениско и Зимний порт)", country: "SK", rkm: 1865.4, bank: "ЛБ", locode: "SKBTS", kind: "Главный порт Словакии (сухогрузный + наливной + СРЗ)", maxDraftM: 2.7, vhf: "13 / 22", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "Verejné prístavy / SPaP", note: "Бассейны Zimný prístav и Pálenisko (нефтегавань, тяжёлые грузы, судоподъёмник верфи), бункеровка ДТ (Slovnaft), сдача льяльных вод. Круизные понтоны SPaP в центре на rkm 1869–1868." },
  { id: "p-komarno", name: "Комарно / Комаром (Komárno / Komárom)", country: "SK", rkm: 1767.0, bank: "ЛБ/ПБ", locode: "SKKNA", kind: "Грузовой порт + Судостроительный завод", maxDraftM: 2.5, vhf: "12 / 18", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "Verejné prístavy / SAM Shipyard", note: "Удобная перегрузка зерна, удобрений и металла, затон и верфь SAM Komárno." },
  { id: "p-gyor-gonyu", name: "Дьёр-Гёнью (Győr-Gönyű Kikötő)", country: "HU", rkm: 1794.0, bank: "ПБ", locode: "HUGYO", kind: "Грузовой / Ro-Ro / зерновой", maxDraftM: 2.5, vhf: "10 / 22", services: ["water", "power", "cranes"], operator: "Győr-Gönyű Kikötő Zrt.", note: "В устье Мошонского Дуная; внимание на перекаты участка Гёнью — Комаром в межень!" },
  { id: "p-budapest-csepel", name: "Будапешт — Свободный порт Чепель (Budapest-Csepel Mahart)", country: "HU", rkm: 1639.7, bank: "ЛБ", locode: "HUBUD", kind: "Крупнейший грузовой и контейнерный порт Венгрии", maxDraftM: 2.7, vhf: "13 / 16", services: ["bunker", "water", "bilge", "power", "cranes", "winter"], operator: "Mahart FreePort / BSZL", note: "Три крупных бассейна (контейнерный, коммерческий, нефтяной), ЖД-ветки, бункер-баржи, сдача отходов CDNI. Пассажирские понтоны MAHART в центре rkm 1648–1645; зимний затон и ремонт в Уйпеште (rkm 1654)." },
  { id: "p-dunaujvaros", name: "Дунауйварош (Dunaújváros Port)", country: "HU", rkm: 1579.0, bank: "ПБ", locode: "HUDUN", kind: "Индустриальный / металлургический / зерновой", maxDraftM: 2.5, vhf: "10", services: ["water", "cranes", "winter"], operator: "Dunaferr / Szalki Port", note: "Отгрузка руды, угля, металлопроката и зерновых." },
  { id: "p-baja", name: "Бая (Baja National Public Port)", country: "HU", rkm: 1479.0, bank: "ЛБ", locode: "HUBAJ", kind: "Зерновой и генеральный порт", maxDraftM: 2.5, vhf: "10", services: ["bunker", "water", "cranes"], operator: "Bajai Országos Közforgalmú Kikötő", note: "Один из главных зерновых хабов Южной Венгрии." },
  { id: "p-mohacs", name: "Мохач (Mohács Border & Cargo Port)", country: "HU", rkm: 1446.8, bank: "ПБ", locode: "HUMOH", kind: "Внешний пограничный КПП Шенгена + грузовой порт", maxDraftM: 2.5, vhf: "16 / 22", services: ["bunker", "water", "bilge", "border", "cranes"], operator: "Mohácsi Határkikötő", note: "ОБЯЗАТЕЛЬНЫЙ пограничный и таможенный контроль Венгрии (вход/выход из Шенгенской зоны ЕС!). Подача документов через CEERIS / агента." },
  { id: "p-bezdan-apatin", name: "Бездан и Апатин (Bezdan KPP & Apatin Marina/Shipyard)", country: "RS", rkm: 1425.5, bank: "ЛБ", locode: "RSBEZ", kind: "Пограничный рейд Сербии + Затон/Верфь Апатин", maxDraftM: 2.5, vhf: "16 / 20", services: ["water", "border", "winter"], operator: "Kapetanija Bezdan / Apatin", note: "На rkm 1425,5 — входной/выходной погранконтроль и таможня Сербии (рейдовая стоянка). На rkm 1401,5 — защищённый затон, марина с бункеровкой и судоремонт Апатин." },
  { id: "p-vukovar", name: "Вуковар (Luka Vukovar)", country: "HR", rkm: 1335.2, bank: "ПБ", locode: "HRVUK", kind: "Главный дунайский порт Хорватии + КПП Шенгена", maxDraftM: 2.6, vhf: "16 / 71", services: ["bunker", "water", "power", "cranes", "border"], operator: "Lučka uprava Vukovar", note: "Открытая набережная стенка на глубокой воде, портальные краны, зерно, удобрения, уголь, пассажирский понтон и пограничный контроль Хорватии (Шенген)." },
  { id: "p-backa-palanka", name: "Бачка-Паланка и Богоево (Luka Bačka Palanka / Bogojevo)", country: "RS", rkm: 1295.0, bank: "ЛБ", locode: "RSBAP", kind: "Грузовой / аграрный порт", maxDraftM: 2.5, vhf: "13 / 20", services: ["water", "cranes", "winter"], operator: "Luka Bačka Palanka / Luka Dunav Bogojevo (rkm 1367)", note: "Перевалка зерна и минеральных удобрений на сербском берегу." },
  { id: "p-novi-sad", name: "Нови-Сад (DP World Novi Sad)", country: "RS", rkm: 1253.5, bank: "ЛБ", locode: "RSNVS", kind: "Контейнерный, зерновой и генеральный порт", maxDraftM: 2.6, vhf: "16 / 10", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "DP World Novi Sad", note: "Защищённый канал ДТД (Дунай — Тиса — Дунай), контейнерный терминал, бункеровка NIS, круизный понтон на rkm 1255. Внимание на мосты Нови-Сада и перекат Бешка ниже!" },
  { id: "p-belgrade-pancevo", name: "Белград и Панчево (Luka Beograd, Сава & Luka Dunav Pančevo)", country: "RS", rkm: 1168.4, bank: "ПБ/ЛБ", locode: "RSBEG", kind: "Столичный грузовой, нефтехимический и круизный узел", maxDraftM: 2.7, vhf: "16 / 71 / 14", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "Luka Beograd / Luka Pančevo / Pristanište Sava", note: "Пассажирский терминал и КПП — в устье реки Сава (Сава км 1,5 ПБ). Грузовой порт Белград — rkm 1168 ПБ; крупный нефтеналивной и зерновой порт Панчево — rkm 1153 ЛБ." },
  { id: "p-smederevo", name: "Смедерево (Luka Smederevo)", country: "RS", rkm: 1116.3, bank: "ПБ", locode: "RSSME", kind: "Металлургический и навалочный порт", maxDraftM: 2.7, vhf: "16 / 10", services: ["bunker", "water", "cranes", "border"], operator: "HBIS Serbia / Kapetanija Smederevo", note: "Старый порт на rkm 1116,3 и индустриальный ковш металлургического комбината (руда, кокс, сталь) на rkm 1111; широкая якорная стоянка для формирования баржевых караванов." },
  { id: "p-veliko-gradiste", name: "Велико-Градиште и Кладово (КПП Сербии у Железных Ворот)", country: "RS", rkm: 1059.2, bank: "ПБ", locode: "RSVGR", kind: "Пограничный КПП + Судоремонт Кладово (rkm 934)", maxDraftM: 2.7, vhf: "16 / 71", services: ["bunker", "water", "border", "winter"], operator: "Kapetanija Veliko Gradište / Brodogradilište Kladovo", note: "Велико-Градиште (rkm 1059) — выходной/входной погранконтроль Сербии перед входом в водохранилище Джердап. Кладово (rkm 934) — верфь, слип и бункер ниже шлюза Джердап I." },
  { id: "p-drobeta", name: "Дробета-Турну-Северин и Оршова (Portul Drobeta-Turnu Severin)", country: "RO", rkm: 931.0, bank: "ЛБ", locode: "RODTS", kind: "Грузовой / пассажирский порт + Верфь Severnav", maxDraftM: 2.7, vhf: "16", services: ["water", "cranes", "border", "winter"], operator: "CN APDF Giurgiu / Severnav Shipyard", note: "Первый крупный порт Румынии ниже Железных Ворот I; крупный судостроительный и судоремонтный завод Severnav." },
  { id: "p-prahovo", name: "Прахово (Luka Prahovo)", country: "RS", rkm: 861.0, bank: "ПБ", locode: "RSPRA", kind: "Химический / навалочный порт и южный КПП Сербии", maxDraftM: 2.6, vhf: "16", services: ["water", "cranes", "border"], operator: "Elixir Prahovo / Kapetanija Prahovo", note: "Сразу ниже шлюза Железные Ворота II (Джердап II): перевалка фосфатов, удобрений, серной кислоты (ADN) и пограничное оформление Сербии." },
  { id: "p-vidin-calafat", name: "Видин и Калафат (Port Vidin / Portul Calafat)", country: "BG", rkm: 790.2, bank: "ПБ/ЛБ", locode: "BGVID", kind: "Грузовой / Ro-Ro / Пассажирский + Погранпост", maxDraftM: 2.5, vhf: "16 / 11", services: ["bunker", "water", "power", "cranes", "border"], operator: "BPI Vidin / APDF Calafat", note: "Болгария и Румыния входят в Шенген: внешний контроль требуется при приходе из Сербии (не-ЕС). Ниже на rkm 796 — мост «Новая Европа» Видин — Калафат." },
  { id: "p-lom", name: "Лом (Пристанище Лом)", country: "BG", rkm: 743.0, bank: "ПБ", locode: "BGLOM", kind: "Крупный сухогрузный порт Северо-Западной Болгарии", maxDraftM: 2.5, vhf: "16 / 11", services: ["water", "power", "cranes", "winter"], operator: "Port Invest Lom / BPI", note: "Ближайший речной порт к Софии: три защищённых бассейна, уголь, зерно, удобрения, металл, ЖД-развязка." },
  { id: "p-svishtov", name: "Свиштов и Корабия / Турну-Мэгуреле", country: "BG", rkm: 554.0, bank: "ПБ/ЛБ", locode: "BGSVZ", kind: "Грузовые и зерновые порты Средне-Нижнего Дуная", maxDraftM: 2.4, vhf: "16 / 14", services: ["water", "cranes"], operator: "Port Svishtov / APDF Turnu Măgurele (rkm 597)", note: "Важные точки погрузки зерна и удобрений. Внимание на перекаты Корабия и Белене — Батин при низкой воде!" },
  { id: "p-ruse-giurgiu", name: "Русе и Джурджу (Port Ruse East/West & Portul Giurgiu)", country: "BG", rkm: 493.0, bank: "ПБ/ЛБ", locode: "BGRDU", kind: "Крупнейший двусторонний портовый, бункерный и ремонтный узел BG/RO", maxDraftM: 2.6, vhf: "16 / 11 / 14", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "Port Complex Ruse / БРП / CN APDF Giurgiu", note: "Русе-Восток (rkm 490), Русе-Запад, наливные терминалы, база БРП, судоремонт и затон; на левом берегу — порт и верфь Джурджу (канал Сфынту-Георге rkm 493). Круглосуточная бункеровка и снабжение." },
  { id: "p-silistra-calarasi", name: "Силистра и Кэлэраши (Silistra / Călărași)", country: "BG", rkm: 375.5, bank: "ПБ/ЛБ", locode: "BGSLS", kind: "Зерновые, пассажирские и индустриальные причалы", maxDraftM: 2.4, vhf: "16", services: ["water", "cranes", "border"], operator: "Port Silistra / APDF Călărași (рукав Борча)", note: "На rkm 375 заканчивается болгарский берег и оба берега Дуная становятся румынскими." },
  { id: "p-cernavoda", name: "Чернаводэ (Portul Cernavodă — вход в канал Дунай — Чёрное море)", country: "RO", rkm: 299.5, bank: "ПБ", locode: "ROCER", kind: "Узловой порт и входной шлюз канала ДЧМК", maxDraftM: 3.8, vhf: "16 / 74", services: ["bunker", "water", "bilge", "cranes", "winter"], operator: "CN ACN (Администрация судоходных каналов) / APDF", note: "Развилка пути: прямо по Дунаю на Брэилу/Галац/Измаил или через шлюз Чернаводэ (CH 74, камеры 310×25 м, макс. осадка на канале до 5,5 м, габарит мостов 16,5 м) на Констанцу-Юг (Аджиджа, 64,4 км)!" },
  { id: "p-constanta-agigea", name: "Констанца-Юг / Аджиджа (Portul Constanța-Sud Agigea — Речной сектор)", country: "RO", rkm: 235.0, bank: "ПБ", locode: "ROCND", kind: "Главный глубоководный морской-речной хаб Чёрного моря", maxDraftM: 5.5, vhf: "67 / 74 / 16", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "CN APM Constanța / ACN", note: "Конечная точка канала ДЧМК (км 0 Аджиджа): перевалка баржевых караванов по 6 барж (зерно, руда, уголь, контейнеры, удобрения) напрямую на океанские суда Panamax/Capesize, бункеровка, верфь SNC." },
  { id: "p-braila", name: "Брэила — Морской Дунай (Portul Brăila)", country: "RO", rkm: 170.0, bank: "ЛБ", locode: "ROBRA", kind: "Морской-речной порт (верхняя граница Морского Дуная!)", maxDraftM: 7.0, vhf: "16 / 68", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "CN APDM Galați / Vard Brăila", note: "От rkm 175 (Брэила) до устья Сулины начинается МОРСКОЙ ДУНАЙ (администрация AFDJ Galați, действуют особые правила RPNR, лоцманская проводка для морских судов). Выше на rkm 165,8 — новый висячий мост Брэилы (габарит 38 м)." },
  { id: "p-galati", name: "Галац (Portul Galați — Bazinul Nou, Docuri, Mineralier)", country: "RO", rkm: 150.0, bank: "ЛБ", locode: "ROGAL", kind: "Крупнейший морской-речной порт на Дунае + Верфь Damen + Штаб AFDJ", maxDraftM: 7.3, vhf: "16 / 68 / 71", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "CN APDM Galați / CNFR Navrom / Damen", note: "Отсюда начинается отсчёт в МОРСКИХ МИЛЯХ (Mm 80 = rkm 150). Внешний пограничный контроль Шенгена (RO) при следовании в Джурджулешты (MD) и порты Украины (Рени/Измаил). База флота Navrom и верфь Damen Galați." },
  { id: "p-giurgiulesti", name: "Джурджулешты (Международный свободный порт Giurgiulești — GIFP)", country: "MD", rkm: 133.8, bank: "ЛБ", locode: "MDGIU", kind: "Единственный морской-речной порт Молдовы (наливной + зерновой + контейнерный)", maxDraftM: 7.0, vhf: "16 / 14", services: ["bunker", "water", "cranes", "border"], operator: "Danube Logistics / GIFP (Mm 72.2)", note: "Устье реки Прут (rkm 133,8 / Mm 72,2): приём как речных барж, так и морских судов с осадкой до 7 м. Пограничный и таможенный контроль Республики Молдова (вне ЕС/Шенгена)." },
  { id: "p-reni", name: "Рени (Ренийский морской торговый порт)", country: "UA", rkm: 128.0, bank: "ЛБ", locode: "UARNI", kind: "Крупный морской-речной порт Украины (Mm 69)", maxDraftM: 7.0, vhf: "16 / 14", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "АМПУ Филиал Рени / ГП «РМТП»", note: "Защищённый затон, более 30 морских и речных причалов (зерно, наливные, генеральные грузы, паром/Ro-Ro), пограничный и таможенный контроль Украины. Особый режим безопасности охраны судоходства!" },
  { id: "p-izmail", name: "Измаил (Измаильский морской торговый порт + база ЧАО «УДП»)", country: "UA", rkm: 93.0, bank: "ЛБ", locode: "UAIZM", kind: "Главный украинский порт на Дунае + судоремонт (Килийское гирло км 85–94)", maxDraftM: 7.0, vhf: "16 / 14 / 73", services: ["bunker", "water", "bilge", "power", "cranes", "border", "winter"], operator: "АМПУ Измаил / ГП «ИМТП» / ЧАО «УДП»", note: "Расположен на Килийском гирле Дуная (км 85–94): три грузовых района, элеваторы, контейнерный терминал, база флота Украинского Дунайского пароходства, затон и СРЗ («Дунайсудосервис» / ИСРЗ)." },
  { id: "p-kiliya-ust", name: "Килия и Усть-Дунайск (Килийский порт + КССРЗ + вход через гирло Быстрое)", country: "UA", rkm: 47.0, bank: "ЛБ", locode: "UAKIL", kind: "Порт, судостроительно-судоремонтный завод и устьевой порт", maxDraftM: 5.8, vhf: "16 / 74", services: ["bunker", "water", "cranes", "border", "winter"], operator: "Портопункт Килия / КССРЗ / Усть-Дунайск", note: "На км 47 Килийского гирла — зерновой терминал и Килийский ССРЗ (слип для барж и теплоходов). Ниже через глубоководный судовой ход (ГСХ) гирла Быстрое (VTS «Дельта», CH 16/74) — выход в Чёрное море." },
  { id: "p-tulcea", name: "Тулча (Portul Tulcea — ворота Дельты Дуная)", country: "RO", rkm: 71.5, bank: "ПБ", locode: "ROTCE", kind: "Морской-речной порт + Верфь Vard Tulcea (Mm 38.5)", maxDraftM: 7.3, vhf: "16 / 68", services: ["bunker", "water", "bilge", "power", "cranes", "border"], operator: "CN APDM Galați / Vard Tulcea", note: "Развилка Тульчинского и Георгиевского гирл перед входом в спрямлённый Сулинский канал (Mm 34 Ceatal Sf. Gheorghe)." },
  { id: "p-sulina", name: "Сулина (Portul Liber Sulina — устье Дуная и Чёрное море)", country: "RO", rkm: 0.0, bank: "ПБ/ЛБ", locode: "ROSUL", kind: "Устьевой свободный порт, лоцманская база AFDJ и выход в Чёрное море", maxDraftM: 7.32, vhf: "16 / 11 / 68", services: ["bunker", "water", "power", "cranes", "border"], operator: "AFDJ Galați / AZL Sulina", note: "Нулевая отметка Сулинского канала (Mm 0 / Hm 0): приём/сдача морских лоцманов AFDJ на Сулинском рейде, оформление прихода с моря, контроль проходной осадки на Сулинском баре (обычно до 7,32 м / 24 футов)." }
];

window.DANUBE_INFO_CHANNELS = [
  // Международные органы и общедунайские системы
  { group: "Международные организации и системы Дуная", country: "INT", title: "Дунайская комиссия (Danube Commission · Будапешт)", url: "https://www.danubecommission.org/dc/ru/", role: "Все службы", desc: "Официальный сайт ДК на русском языке: ОППД, электронная библиотека, гидрометеорология, охрана судоходства, тарифы." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "CEERIS — Единое окно судовой отчётности на Дунае", url: "https://www.ceeris.org/", role: "Судоводитель", desc: "Central European Reporting Information System: однократная электронная подача Crew List, Pax List и Cargo Manifest для пограничных и портовых служб стран Дуная." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "Danube FIS Portal (Единый портал фарватера Дуная)", url: "https://www.danubeportal.com/", role: "Судоводитель", desc: "Сводка глубин на критических перекатах, мостов, шлюзов, водомерных постов и стоянок по всему Дунаю." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "D4D Portal — Электронные навигационные карты Inland ENC", url: "https://d4d-portal.info/", role: "Судоводитель", desc: "Официальные бесплатные карты стандарта Inland ECDIS 2.4/2.5 для навигационных программ (Periskal, Tresco, Navigo, OpenCPN)." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "ЕЭК ООН (UNECE SC.3) — ЕПСВВП (CEVNI) и ВОПОГ (ADN)", url: "https://unece.org/transport/inland-water-transport", role: "Судоводитель", desc: "Официальные тексты и поправки ЕПСВВП и правил перевозки опасных грузов ВОПОГ на русском, английском и французском языках." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "CESNI — Европейские стандарты ES-TRIN, ES-QIN и ES-RIS", url: "https://www.cesni.eu/", role: "Все службы", desc: "Европейские стандарты технических требований к судам (ES-TRIN) и дипломирования экипажей (ES-QIN / Директива 2017/2397)." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "CDNI & SPE-CDNI 3.0 — Сдача подсланевых вод и отходов", url: "https://www.cdni-iwt.org/?lang=en", role: "Механик", desc: "Интерактивная карта приёмных станций Bilge/Sludge, личный кабинет ECO-счёта и инструкции к приложению SPE-CDNI 3.0 при бункеровке." },
  { group: "Международные организации и системы Дуная", country: "INT", title: "EDINNA — Сеть учебных заведений внутреннего судоходства", url: "https://www.edinna.eu/", role: "Все службы", desc: "Европейские учебные материалы, тренажёры и стандарты обучения матросов, мотористов и судоводителей Дуная и Рейна." },

  // Национальные службы FIS/RIS, NtS и Гидропосты по 10 странам
  { group: "Германия (DE · rkm 2414,7 – 2201,8)", country: "DE", title: "ELWIS — Извещения судоводителям (NtS), глубины и шлюзы ФРГ", url: "https://www.elwis.de/", role: "Судоводитель", desc: "Официальный портал WSV Германии: оперативные перекрытия шлюзов, промеры глубин Штраубинг — Вильсхофен, ледовые сводки." },
  { group: "Германия (DE · rkm 2414,7 – 2201,8)", country: "DE", title: "PEGELONLINE — Уровни воды и прогнозы по постам Германии", url: "https://www.pegelonline.wsv.de/", role: "Судоводитель", desc: "Онлайн-графики и прогнозы по ключевым постам Регенсбург, Штраубинг, Пфеллинг (Pfelling!), Деггендорф, Хофкирхен, Пассау." },

  { group: "Австрия (AT · rkm 2223,2 – 1872,7)", country: "AT", title: "DoRIS (Donau River Information Services · Австрия)", url: "https://www.doris.bmk.gv.at/", role: "Судоводитель", desc: "Уровни воды, фактический просвет 7 низких мостов Австрии в реальном времени, статус камер 9 дунайских шлюзов, NtS и карты IENC." },
  { group: "Австрия (AT · rkm 2223,2 – 1872,7)", country: "AT", title: "via donau — Справочники, промеры Вахау и Восток Вены", url: "https://www.viadonau.org/en/", role: "Все службы", desc: "Публикации Manual on Danube Navigation, промеры перекатов Вахау и участка Вена — Хайнбург, правила получения патента." },

  { group: "Словакия (SK · rkm 1880,2 – 1708,2)", country: "SK", title: "Slovak RIS / SVP — Извещения NtS и шлюз Габчиково", url: "https://ris.svp.sk/", role: "Судоводитель", desc: "Официальные извещения судоводителям Словакии, режим работы камер гидроузла Габчиково (CH 78) и габариты фарватера." },
  { group: "Словакия (SK · rkm 1880,2 – 1708,2)", country: "SK", title: "SHMÚ Hydro — Уровни и прогнозы Дуная (Девин, Братислава, Медведов, Штурово)", url: "https://www.shmu.sk/en/?page=1&id=hydro_vod_all", role: "Судоводитель", desc: "Словацкий гидрометеоинститут: точные графики уровней, температуры воды и многосуточный прогноз." },
  { group: "Словакия (SK · rkm 1880,2 – 1708,2)", country: "SK", title: "Dopravný úrad (Транспортное управление Словакии — Дипломы и Schifferdienstbuch)", url: "https://plavba.nsat.sk/", role: "Все службы", desc: "Оформление служебных книжек плавсостава, квалификационных свидетельств ЕС и экзамены." },

  { group: "Венгрия (HU · rkm 1850,2 – 1433,0)", country: "HU", title: "HYDROINFO.HU — Главная сводка уровней и прогнозов по всему Дунаю!", url: "https://www.hydroinfo.hu/en/hidinfo.html", role: "Судоводитель", desc: "Самая популярная у капитанов сводная таблица уровней и 6-суточных прогнозов от Пассау и Вены через Будапешт и Мохач до Железных Ворот." },
  { group: "Венгрия (HU · rkm 1850,2 – 1433,0)", country: "HU", title: "Pannon RIS — Извещения NtS и перекаты Венгрии", url: "https://www.pannonris.hu/", role: "Судоводитель", desc: "Сводка лимитирующих глубин на венгерских перекатах (Гёнью, Надьмарош, Будафок, Дунафёльдвар, Пакш) и официальные NtS." },
  { group: "Венгрия (HU · rkm 1850,2 – 1433,0)", country: "HU", title: "MAHART PassNave / Ports — Понтоны Будапешта и Венгрии", url: "https://www.mahartports.hu/en", role: "Судоводитель", desc: "Схема, нумерация и бронирование причальных понтонов в Будапеште, Вышеграде, Эстергоме." },

  { group: "Хорватия (HR · rkm 1433,0 – 1295,5 + Драва/Сава)", country: "HR", title: "CRUP / Vodniputovi.hr — Хорватский портал RIS и глубин", url: "https://www.vodniputovi.hr/", role: "Судоводитель", desc: "Извещения судоводителям, промеры на участке Батина — Вуковар — Илок и на реках Драва (до Осиека) и Сава." },
  { group: "Хорватия (HR · rkm 1433,0 – 1295,5 + Драва/Сава)", country: "HR", title: "DHMZ Hydro — Гидропосты Хорватии (Батина, Алмаш, Вуковар, Илок)", url: "https://hidro.dhz.hr/", role: "Судоводитель", desc: "Оперативные уровни воды и расходы по хорватским постам." },

  { group: "Сербия (RS · rkm 1433,0 – 845,6 + Сава/Тиса)", country: "RS", title: "PLOVPUT — Дирекция водных путей Сербии (NtS, карты IENC, перекаты)", url: "https://www.plovput.gov.rs/", role: "Судоводитель", desc: "Ежедневный бюллетень глубин на перекатах (Апатин, Черевич, Футог, Бешка, Прелив), статус шлюзов Джердап I/II, карты IENC Сербии." },
  { group: "Сербия (RS · rkm 1433,0 – 845,6 + Сава/Тиса)", country: "RS", title: "RHMZ Srbije — Гидрологическая сводка и прогноз ветра Кошава", url: "https://www.hidmet.gov.rs/eng/hidrologija/izvestajne/index.php", role: "Судоводитель", desc: "Уровни по постам Бездан, Апатин, Богоево, Нови-Сад, Земун, Панчево, Смедерево, Велико-Градиште, Прахово и штормовые предупреждения о ветре Кошава!" },

  { group: "Болгария (BG · rkm 845,6 – 374,1)", country: "BG", title: "ИАППД / EAEMDR (Русе) — Глубины перекатов, уровни и прогнозы Нижнего Дуная", url: "https://www.appd-bg.org/", role: "Судоводитель", desc: "Ежедневный бюллетень критических перекатов болгарско-румынского участка (Белене, Батин, Вардим, Попина), уровни от Ново-Село до Силистры." },
  { group: "Болгария (BG · rkm 845,6 – 374,1)", country: "BG", title: "BULRIS — Болгарская речная информационная система (NtS и трафик)", url: "https://www.bulris.bg/", role: "Судоводитель", desc: "Извещения судоводителям, метеоданные и навигационная обстановка Болгарии." },
  { group: "Болгария (BG · rkm 845,6 – 374,1)", country: "BG", title: "ИА «Морска администрация» (ИАМА) — Надзор и дипломирование", url: "https://www.marad.bg/", role: "Все службы", desc: "Капитании Видина, Лома, Русе и Силистры, квалификационные свидетельства и судовые проверки." },

  { group: "Румыния (RO · rkm 1075,0 – 0 / Mm 0 + Каналы)", country: "RO", title: "AFDJ Galați — Администрация Нижнего Дуная (Ежедневный бюллетень уровней и глубин!)", url: "https://www.afdj.ro/ro/cotele-dunarii", role: "Судоводитель", desc: "Ежедневные уровни (Cotele Dunării), минимальные глубины на перекатах Речного и Морского Дуная, проходная осадка на Сулинском баре, NtS." },
  { group: "Румыния (RO · rkm 1075,0 – 0 / Mm 0 + Каналы)", country: "RO", title: "RORIS — Румынская система речных информационных служб", url: "https://www.roris.ro/", role: "Судоводитель", desc: "Извещения судоводителям Румынии, карты IENC румынского участка и дельты." },
  { group: "Румыния (RO · rkm 1075,0 – 0 / Mm 0 + Каналы)", country: "RO", title: "CN ACN — Администрация судоходных каналов (Чернаводэ — Констанца и Поарта-Албэ — Мидия)", url: "https://www.acn.ro/", role: "Судоводитель", desc: "Правила прохода, тарифы, расписание шлюзов Чернаводэ, Аджиджа, Овидиу и Нэводари, ветровые ограничения." },
  { group: "Румыния (RO · rkm 1075,0 – 0 / Mm 0 + Каналы)", country: "RO", title: "ANR (Autoritatea Navală Română) — Румынская морская/речная администрация", url: "https://portal.rna.ro/", role: "Все службы", desc: "Капитании портов Румынии, национальные правила RPNR, дипломирование экипажей и инспекция флага/порта." },

  { group: "Молдова (MD · rkm 134,1 – 133,5 / Mm 72,2)", country: "MD", title: "Водное агентство Республики Молдова (Agenția Navală · ANRM)", url: "https://nma.gov.md/", role: "Все службы", desc: "Извещения, портовый контроль и дипломирование в Республике Молдова." },
  { group: "Молдова (MD · rkm 134,1 – 133,5 / Mm 72,2)", country: "MD", title: "Международный свободный порт Джурджулешты (GIFP)", url: "https://gifp.md/ru/", role: "Судоводитель", desc: "Правила захода, глубины у терминалов и контакты служб порта на русском языке." },

  { group: "Украина (UA · rkm 133,5 – 0 Килийское гирло и ГСХ Быстрое)", country: "UA", title: "АМПУ (Администрация морских портов Украины — Рени, Измаил, Усть-Дунайск)", url: "https://www.uspa.gov.ua/", role: "Судоводитель", desc: "Официальная информация по дунайским портам Украины, проходной осадке ГСХ «Дунай — Чёрное море» (гирло Быстрое) и лоцманской проводке." },
  { group: "Украина (UA · rkm 133,5 – 0 Килийское гирло и ГСХ Быстрое)", country: "UA", title: "Администрация судоходства Украины (Морська адміністрація)", url: "https://marad.gov.ua/", role: "Все службы", desc: "Документы моряков и речников, удостоверения личности моряка, подтверждение квалификации, безопасность судоходства." },

  // Погода, AIS и профессиональные сообщества экипажей
  { group: "Метеорология, AIS и профессиональные ресурсы экипажей", country: "INT", title: "Windy.com — Прогноз ветра (Кошава / Бора), тумана и гроз над Дунаем", url: "https://www.windy.com/45.200/21.400?wind,45.200,21.400,7", role: "Судоводитель", desc: "Мультимодельный прогноз ECMWF/ICON порывов ветра на подходных каналах, в ущелье Железных Ворот и на выходе в Чёрное море." },
  { group: "Метеорология, AIS и профессиональные ресурсы экипажей", country: "INT", title: "MarineTraffic / VesselFinder — AIS-обстановка на Дунае", url: "https://www.vesselfinder.com/", role: "Все службы", desc: "Онлайн-позиции судов по AIS для планирования смены экипажа, снабжения и оценки очередей перед шлюзами и на рейде Сулины." },
  { group: "Метеорология, AIS и профессиональные ресурсы экипажей", country: "INT", title: "Binnenschifferforum — Крупнейший европейский форум речников (Дунай / Рейн)", url: "https://www.binnenschifferforum.de/", role: "Все службы", desc: "База данных тысяч речных судов (история корпусов, двигатели, верфи), обсуждение условий навигации, вакансий и техники." }
];

window.DANUBE_LIBRARY_DOCS = [
  {
    id: "doc-01",
    code: "ДК · ОППД 2023",
    title: "Основные положения о плавании по Дунаю (ОППД, ред. 2023 г.)",
    issuer: "Дунайская комиссия (Будапешт)",
    year: "2023",
    lang: "Русский (официальный)",
    role: "Судоводитель",
    sizeMb: "12.8 МБ",
    file: "docs/01_OPPD_2023_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2023/DFND/ru_DFND_2023.pdf",
    summary: "Главный настольный документ каждого судоводителя на Дунае: правила расхождения (включая «Синий щит»), обгона, прохода мостов и шлюзов, стоянки, полный цветной альбом ночных огней, дневных знаков, звуковых сигналов и береговых/плавучих знаков судоходной обстановки (Приложения 1–10)."
  },
  {
    id: "doc-02",
    code: "ДК · Местные правила 2024",
    title: "Местные правила плавания по Дунаю (Особые положения придунайских стран)",
    issuer: "Дунайская комиссия",
    year: "2024",
    lang: "Русский (официальный)",
    role: "Судоводитель",
    sizeMb: "1.8 МБ",
    file: "docs/02_Local_Rules_Danube_2024_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2024/Local_rules_2022/ru_local_rules_2022.pdf",
    summary: "Специальные национальные требования всех придунайских государств: предельные габариты толкаемых и счаленных составов по участкам (вверх и вниз), участки с запретом обгона и расхождения, скоростные ограничения, правила прохода пограничных и сложных секторов."
  },
  {
    id: "doc-03",
    code: "ДК · Радиосвязь Дунай",
    title: "Руководство по службе радиосвязи на ВВП — Региональная часть: Дунай",
    issuer: "Дунайская комиссия",
    year: "2022",
    lang: "Русский (официальный)",
    role: "Судоводитель",
    sizeMb: "8.7 МБ",
    file: "docs/03_Radio_Guide_Danube_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2022/Radio/ru_radio_guide.pdf",
    summary: "Полный справочник УКВ-радиосвязи на Дунае на русском языке: обязательное радиооборудование по странам, распределение симплексных и дуплексных каналов, позывные и рабочие каналы всех шлюзов, капитаний, сигнальных постов и портов от Кельхайма до Сулины и Измаила."
  },
  {
    id: "doc-04",
    code: "RAINWAT 2023",
    title: "Региональное соглашение о радиотелефонной связи на ВВП (RAINWAT, ред. 2023)",
    issuer: "Комитет RAINWAT / Дунайская комиссия",
    year: "2023",
    lang: "English (+ перевод в разделе «Учебники»)",
    role: "Судоводитель",
    sizeMb: "2.3 МБ",
    file: "docs/04_RAINWAT_Agreement_2023_EN.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2023/Rainwat_2023/en_rainwat.pdf",
    summary: "Актуальный текст соглашения RAINWAT с режимом мощности (1 Вт / 25 Вт), передачей ATIS-кода и правилами работы в сетях «Судно — судно» (CH 10), «Судно — навигационная информация», «Судно — порт» и «Связь на борту» (CH 15/17)."
  },
  {
    id: "doc-05",
    code: "ДК · Уровни НСРУ и ВСУ",
    title: "Низкий судоходный (НСРУ/RNW) и высокий судоходный уровень (ВСУ/HSW) на Дунае (1991–2020)",
    issuer: "Дунайская комиссия",
    year: "2023",
    lang: "Русский / Deutsch / Français",
    role: "Судоводитель",
    sizeMb: "3.7 МБ",
    file: "docs/05_Water_Levels_NSRU_VSU_1991_2020_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2023/NSRU_VSU_1991_2020_de_fr_ru.pdf",
    summary: "Эталонные таблицы характерных уровней воды (RNW/LNWL и HSW/HNWL) по основным водомерным постам всего Дуная — необходимы для точного пересчёта глубин на перекатах и подмостовых габаритов."
  },
  {
    id: "doc-06",
    code: "ДК · Габариты фарватера 2024",
    title: "План основных работ по достижению рекомендуемых габаритов судового хода и ГТС на Дунае",
    issuer: "Дунайская комиссия",
    year: "2024",
    lang: "Русский (официальный)",
    role: "Судоводитель",
    sizeMb: "3.1 МБ",
    file: "docs/06_Fairway_Gabarits_Plan_2024_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2024/plan_of_big_works/ru_PGT_2024.pdf",
    summary: "Нормативные и фактические ширины/глубины фарватера, радиусы закруглений, параметры всех шлюзов и перечень критических лимитирующих участков по каждому сектору Дуная."
  },
  {
    id: "doc-07",
    code: "ДК · Охрана судоходства 2025",
    title: "Рекомендации по обеспечению охраны судоходства на Дунае (изд. 2025 г.)",
    issuer: "Дунайская комиссия",
    year: "2025",
    lang: "Русский (официальный)",
    role: "Все службы",
    sizeMb: "0.9 МБ",
    file: "docs/07_Navigation_Security_2025_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2025/security_recommendations/ru_sec_rec.pdf",
    summary: "Уровни охраны на борту и в портах, действия экипажа при угрозах безопасности, а также Приложение 1 с прямыми телефонами и адресами водной полиции и компетентных служб всех придунайских стран."
  },
  {
    id: "doc-08",
    code: "ДК · Судовые отходы 2022",
    title: "Рекомендации по организации сбора отходов с судов, эксплуатируемых на Дунае",
    issuer: "Дунайская комиссия",
    year: "2022",
    lang: "Русский (официальный)",
    role: "Механик",
    sizeMb: "1.1 МБ",
    file: "docs/08_Ship_Waste_Collection_2022_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2022/waste_recommendations/ru_rec_waste.pdf",
    summary: "Обязательный документ для старшего механика и капитана: правила обращения с подсланевыми водами, отработанным маслом, шламом, сточными водами и бытовым мусором, ведение Журнала учёта отработанных масел."
  },
  {
    id: "doc-09",
    code: "ДК · Сборы и тарифы 2025",
    title: "Информационный сборник о действующих в дунайском судоходстве сборах, тарифах и пошлинах",
    issuer: "Дунайская комиссия",
    year: "2025",
    lang: "Русский (официальный)",
    role: "Судоводитель",
    sizeMb: "3.0 МБ",
    file: "docs/09_Danube_Tariffs_Charges_2025_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/2025/Tarifs_2025/ru_tarifs_2025.pdf",
    summary: "Сводка портовых, канальных (ДЧМК, Сулинский канал), лоцманских и маячных сборов, тарифов за стоянку и сборы за отходы по странам Дунайского бассейна."
  },
  {
    id: "doc-10",
    code: "Белградская конвенция",
    title: "Конвенция о режиме судоходства на Дунае (Белград, 1948 г.)",
    issuer: "Дунайская комиссия",
    year: "1948 / действ.",
    lang: "Русский (официальный)",
    role: "Все службы",
    sizeMb: "0.2 МБ",
    file: "docs/10_Belgrade_Convention_1948_RU.pdf",
    sourceUrl: "https://danubecommission.org/extranet/e-archive/convention-ru.pdf",
    summary: "Основополагающий международно-правовой акт, гарантирующий свободу торгового судоходства на Дунае от Ульма до Чёрного моря с выходом к морю через Сулинский канал."
  },
  {
    id: "doc-11",
    code: "Viadonau · Границы 2025",
    title: "Practical Manual on Border Controls along the Danube (5-е издание, 2025 г.)",
    issuer: "viadonau / EUSDR PA1a",
    year: "2025",
    lang: "English (+ полный русский конспект в «Учебниках»)",
    role: "Судоводитель",
    sizeMb: "22.5 МБ",
    file: "docs/11_Border_Controls_Manual_2025_EN.pdf",
    sourceUrl: "https://www.viadonau.org/fileadmin/content/viadonau/06Unternehmen/Dokumente/2025/20250127_5th_edition_Manual_on_Border_Controls.pdf",
    summary: "Подробнейшее практическое руководство по всем пограничным и таможенным пунктам Дуная (после вступления BG и RO в Шенген!): процедуры, бланки, якорные стоянки КПП, контакты пограничной полиции и таможни."
  },
  {
    id: "doc-12",
    code: "Viadonau · Учебник Дуная",
    title: "Manual on Danube Navigation (Классический учебник судоходства по Дунаю, 4-е изд.)",
    issuer: "viadonau (Вена, Австрия)",
    year: "4th Ed.",
    lang: "English (+ русский учебник-перевод в приложении)",
    role: "Все службы",
    sizeMb: "18.2 МБ",
    file: "docs/12_Manual_on_Danube_Navigation_Viadonau_EN.pdf",
    sourceUrl: "https://www.viadonau.org/fileadmin/user_upload/Manual_on_Danube_Navigation.pdf",
    summary: "Эталонный европейский иллюстрированный учебник: гидрология и габариты Дуная, типы судов и барж, судовые энергетические установки, RIS/Inland ECDIS, порты, логистика, право и подготовка экипажей."
  },
  {
    id: "doc-13",
    code: "CDNI · SPE-CDNI 3.0",
    title: "Руководство по системе SPE-CDNI 3.0 (оплата утилизации нефтеотходов при бункеровке)",
    issuer: "Секретариат CDNI (Страсбург)",
    year: "2023",
    lang: "English (+ русская инструкция механика в приложении)",
    role: "Механик",
    sizeMb: "0.2 МБ",
    file: "docs/13_SPE_CDNI_3_0_Bunkering_Waste_Guide_EN.pdf",
    sourceUrl: "https://www.cdni-iwt.org/wp-content/uploads/2023/07/SPE-CDNI-3.0_en.pdf",
    summary: "Пошаговая инструкция по мобильному приложению SPE-CDNI 3.0 и распечатанному QR-коду ECO-ID при бункеровке газойлем (сбор 8,50 € за 1000 л) для бесплатной сдачи Bilge и отработанного масла."
  },
  {
    id: "doc-14",
    code: "CDNI · Сортировка отходов",
    title: "Руководство CDNI по раздельному сбору и маркировке судовых отходов на борту",
    issuer: "Секретариат CDNI",
    year: "2022",
    lang: "English (+ перевод для боцмана и механика)",
    role: "Матрос",
    sizeMb: "0.2 МБ",
    file: "docs/14_CDNI_Onboard_Waste_Sorting_EN.pdf",
    sourceUrl: "https://www.cdni-iwt.org/wp-content/uploads/2022/05/CDNI_Lignes-directrices_en.pdf",
    summary: "Европейский стандарт пиктограмм и сортировки бытовых и эксплуатационных отходов на борту судна (стекло, пластик/металл, бумага, органика, промасленная ветошь/фильтры)."
  },
  {
    id: "doc-15",
    code: "Plovput · Danube Glossary",
    title: "Basic Danube Glossary (Иллюстрированный терминологический глоссарий Дуная)",
    issuer: "Plovput / Danube STREAM",
    year: "2019",
    lang: "English (+ 5-язычный словарь RU/DE/EN/RO/SR в приложении)",
    role: "Все службы",
    sizeMb: "2.1 МБ",
    file: "docs/15_Danube_Navigation_Glossary_Plovput_EN.pdf",
    sourceUrl: "http://www.plovput.rs/file/danube-stream/Danube-STREAM-GLOSSARY%2820190301%29-ENG.pdf",
    summary: "Толковый справочник навигационных, гидротехнических и судовых терминов Дуная с фотографиями буев, шпор, шевронов и сооружений."
  },
  {
    id: "doc-16",
    code: "ДК · Техпредписания судов",
    title: "Технические предписания для судов внутреннего плавания (Дополнения и поправки)",
    issuer: "Дунайская комиссия",
    year: "2016",
    lang: "Русский (официальный)",
    role: "Механик",
    sizeMb: "0.2 МБ",
    file: "docs/16_Technical_Regulations_Vessels_RU.pdf",
    sourceUrl: "https://www.danubecommission.org/uploads/doc/publication/Vorschriften_techn_2016/ru_tech_2016.pdf",
    summary: "Технические требования к судовым механизмам, рулевым устройствам, аварийным источникам питания, противопожарным и осушительным системам речных судов."
  }
];

window.DANUBE_SIGNS_LIGHTS = {
  signs: [
    {
      code: "A.1",
      title: "Запрещение прохода",
      category: "Запрещающие (A)",
      meaning: "Проход закрыт (на шлюзах, под пролётами мостов или при перекрытии фарватера). Эквивалентно двум горизонтальным или одному красному огню на шлюзе.",
      svg: `<svg viewBox="0 0 120 90"><rect x="14" y="14" width="92" height="62" rx="4" fill="#d92b2b" stroke="#1e293b" stroke-width="2"/><rect x="14" y="34" width="92" height="22" fill="#ffffff"/></svg>`
    },
    {
      code: "A.2",
      title: "Запрещение всякого обгона",
      category: "Запрещающие (A)",
      meaning: "Обгон любых судов запрещён (узкие изгибы, подходы к шлюзам, мостовые переходы).",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><path d="M46 66 V28 M38 36 L46 26 L54 36" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/><path d="M74 66 V28 M66 36 L74 26 L82 36" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/><line x1="24" y1="10" x2="96" y2="80" stroke="#d92b2b" stroke-width="7"/></svg>`
    },
    {
      code: "A.4",
      title: "Запрещение встречи и обгона",
      category: "Запрещающие (A)",
      meaning: "Односторонний участок! Запрещены и расхождение со встречными, и обгон (регулируется сигналами или докладом по УКВ CH 10/16).",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><path d="M46 66 V28 M38 36 L46 26 L54 36" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/><path d="M74 26 V64 M66 56 L74 66 L82 56" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/><line x1="24" y1="10" x2="96" y2="80" stroke="#d92b2b" stroke-width="7"/></svg>`
    },
    {
      code: "A.5",
      title: "Запрещение стоянки",
      category: "Запрещающие (A)",
      meaning: "Запрещена швартовка и якорная стоянка со стороны реки, на которой установлен знак.",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><text x="60" y="57" text-anchor="middle" font-size="38" font-weight="800" fill="#111827" font-family="sans-serif">P</text><line x1="24" y1="10" x2="96" y2="80" stroke="#d92b2b" stroke-width="7"/></svg>`
    },
    {
      code: "A.9",
      title: "Не создавать волнения!",
      category: "Запрещающие (A)",
      meaning: "Сбавить ход во избежание опасной волны у понтонов, плавкранов, земснарядов и заправок.",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><path d="M32 42 Q46 30 60 42 T88 42 M32 56 Q46 44 60 56 T88 56" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/><line x1="24" y1="10" x2="96" y2="80" stroke="#d92b2b" stroke-width="7"/></svg>`
    },
    {
      code: "B.6",
      title: "Ограничение максимальной скорости (км/ч)",
      category: "Предписывающие (B)",
      meaning: "Не превышать указанную скорость относительно берега (SOG, км/ч).",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><text x="60" y="57" text-anchor="middle" font-size="34" font-weight="800" fill="#111827" font-family="sans-serif">12</text></svg>`
    },
    {
      code: "B.11",
      title: "Обязанность вступить в радиотелефонную связь",
      category: "Предписывающие (B)",
      meaning: "Обязательно включить и нести вахту / доложить на указанном УКВ-канале (например, VHF 10, 16, 18, 74).",
      svg: `<svg viewBox="0 0 120 90"><rect x="16" y="6" width="88" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><text x="60" y="38" text-anchor="middle" font-size="16" font-weight="800" fill="#111827" font-family="sans-serif">VHF</text><text x="60" y="66" text-anchor="middle" font-size="26" font-weight="800" fill="#111827" font-family="sans-serif">16</text></svg>`
    },
    {
      code: "C.1 / C.2",
      title: "Ограничение глубины воды / надводного габарита",
      category: "Ограничивающие (C)",
      meaning: "Треугольник вершиной вниз (глубина) или вверх (высота над водой в метрах).",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="4" fill="#ffffff" stroke="#d92b2b" stroke-width="8"/><polygon points="24,14 96,14 60,28" fill="#111827"/><text x="60" y="62" text-anchor="middle" font-size="24" font-weight="800" fill="#111827" font-family="sans-serif">6,40</text></svg>`
    },
    {
      code: "D.1a",
      title: "Рекомендуемый пролёт моста (двусторонний)",
      category: "Рекомендующие (D)",
      meaning: "Жёлтый ромб на ферме моста: рекомендуемый судоходный пролёт для движения в обоих направлениях (два жёлтых ромба или белый/жёлтый щит — односторонний пролёт!).",
      svg: `<svg viewBox="0 0 120 90"><rect x="10" y="18" width="100" height="14" fill="#475569"/><polygon points="60,20 84,48 60,76 36,48" fill="#facc15" stroke="#1e293b" stroke-width="2.5"/></svg>`
    },
    {
      code: "E.5 / E.7",
      title: "Разрешение стоянки / швартовки",
      category: "Указательные (E)",
      meaning: "Синий щит с белой буквой P (стоянка разрешена) или якорем / швартовной тумбой.",
      svg: `<svg viewBox="0 0 120 90"><rect x="20" y="6" width="80" height="78" rx="6" fill="#0369a1" stroke="#ffffff" stroke-width="3"/><text x="60" y="58" text-anchor="middle" font-size="40" font-weight="800" fill="#ffffff" font-family="sans-serif">P</text></svg>`
    },
    {
      code: "Буи ПБ и ЛБ",
      title: "Плавучая обстановка фарватера Дуная (ПБ = красный, ЛБ = зелёный!)",
      category: "Латеральные буи",
      meaning: "ВНИМАНИЕ! На Дунае стороны считаются ОТ ИСТОКА К УСТЬЮ (по течению): Правый берег (ПБ) — КРАСНЫЕ цилиндрические буи; Левый берег (ЛБ) — ЗЕЛЁНЫЕ конические буи; разделение фарватера — красно-зелёный шар!",
      svg: `<svg viewBox="0 0 120 90"><path d="M8 74 Q36 68 60 74 T112 74" fill="none" stroke="#0284c7" stroke-width="3"/><rect x="20" y="28" width="22" height="42" rx="2" fill="#dc2626" stroke="#111827" stroke-width="1.5"/><circle cx="31" cy="21" r="4" fill="#fca5a5"/><polygon points="88,24 73,70 103,70" fill="#16a34a" stroke="#111827" stroke-width="1.5"/><circle cx="88" cy="18" r="4" fill="#86efac"/></svg>`
    },
    {
      code: "Синий щит",
      title: "«Синий щит» с белым проблесковым огнём (ст. 6.04 ОППД)",
      category: "Сигналы судов",
      meaning: "Уникальное правило ВВП Европы и Дуная! Судно, идущее ВВЕРХ, выставляет синий щит по правому борту рулевой рубки + белый проблесковый огонь, предлагая расхождение ПРАВЫМИ бортами; встречное судно ВНИЗ обязано ответить тем же синим щитом!",
      svg: `<svg viewBox="0 0 120 90"><rect x="30" y="24" width="60" height="52" rx="4" fill="#0284c7" stroke="#ffffff" stroke-width="4"/><circle cx="60" cy="14" r="7" fill="#fef08a" stroke="#eab308" stroke-width="2"/><line x1="60" y1="2" x2="60" y2="5" stroke="#eab308" stroke-width="2"/><line x1="46" y1="14" x2="49" y2="14" stroke="#eab308" stroke-width="2"/><line x1="71" y1="14" x2="74" y2="14" stroke="#eab308" stroke-width="2"/></svg>`
    }
  ],
  vesselLights: [
    { title: "Одиночное самоходное судно на ходу (L ≤ 110 м)", day: "Без дневных фигур", night: "Белый топовый огонь спереди, бортовые (зелёный правый / красный левый) и белый кормовой огонь (свыше 110 м — второй белый топовый сзади и выше).", article: "ст. 3.08 ОППД" },
    { title: "Толкаемый состав на ходу (Schubverband)", day: "Без дневных фигур", night: "3 белых топовых огня равносторонним треугольником на головной барже + бортовые огни по габариту ширины + на толкаче 3 белых кормовых огня в ряд.", article: "ст. 3.10 ОППД" },
    { title: "Опасные грузы ВОПОГ / ADN — 1 синий конус / огонь", day: "1 синий конус вершиной вниз", night: "1 синий круговой огонь", article: "ст. 3.14 p.1 (легковоспламеняющиеся жидкости, нефтепродукты, бензин/ДТ в танкерах). Дистанция стоянки ≥ 10 м / 50 м." },
    { title: "Опасные грузы ВОПОГ / ADN — 2 синих конуса / огня", day: "2 синих конуса вертикально", night: "2 синих круговых огня вертикально", article: "ст. 3.14 p.2 (токсичные вещества, аммиак, химия). Повышенная зона безопасности на стоянке и запрет шлюзования с пассажирскими судами!" },
    { title: "Опасные грузы ВОПОГ / ADN — 3 синих конуса / огня", day: "3 синих конуса вертикально", night: "3 синих круговых огня вертикально", article: "ст. 3.14 p.3 (взрывчатые вещества класса 1). Шлюзование строго отдельно, стоянка только на спецрейдах!" },
    { title: "Пассажирское судно (L < 20 м / катер ≥ 12 пасс.) и паром", day: "Жёлтый ромб (для малых пассажирских); свободноходный паром — зелёный шар", night: "У парома: зелёный круговой огонь над белым круговым огнём + бортовые", article: "ст. 3.15–3.16 ОППД" },
    { title: "Судно на якоре / ошвартованное у фарватера", day: "Чёрный шар в носовой части (при стоянке на якоре)", night: "Белый круговой огонь со стороны судового хода (при большой длине — носовой и кормовой белые круговые); у плавучего трубопровода земснаряда — жёлтые огни", article: "ст. 3.20 ОППД" },
    { title: "Судно на мели / потерявшее возможность манёвра", day: "Красно-белый флаг или 2 чёрных шара (+ белый шар со свободной стороны прохода)", night: "Красный огонь над белым со стороны закрытого прохода; красный над двумя белыми (или белый) со стороны свободного прохода!", article: "ст. 3.25 / 3.18 ОППД" }
  ]
};
