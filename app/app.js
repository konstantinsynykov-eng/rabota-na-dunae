/* Работа на Дунае — Главный контроллер настольного приложения (Windows Electron + браузерный режим) */
(function () {
  "use strict";

  const STORAGE_KEY = "rabota-na-dunae-state-v1";
  const desktop = window.danubeDesktop || null;

  const VIEW_META = {
    home: {
      title: "Главная · Работа на Дунае",
      sub: "Кельхайм (rkm 2414,7) — Сулина / Констанца / Измаил (0 км) · 10 стран · Все службы судна"
    },
    navigator: {
      title: "Служба судоводителя (Мостик и Навигация)",
      sub: "План перехода, интерактивная карта, 21 шлюз и 41 мост, проседание Squat/UKC, знаки ОППД, УКВ и границы"
    },
    engineer: {
      title: "Машинное отделение (Механику и Электромеханику)",
      sub: "12 типов двигателей, ВРК и редукторов, калькулятор бункера и SPE-CDNI, аварийная диагностика и журнал моточасов"
    },
    deckhand: {
      title: "Палубная служба (Матросу и Боцману)",
      sub: "10 иллюстрированных узлов (SVG), швартовка на дунайском течении, счалка барж, шлюзование и сигналы"
    },
    ports: {
      title: "Порты, Стоянки и Предприятия Дуная",
      sub: "40 портовых хабов, 281 пункт Атласа, 65 пассажирских понтонов, перекаты, судоремонтные верфи и пароходства"
    },
    library: {
      title: "Офлайн-библиотека PDF, Русские учебники и Словарь",
      sub: "16 встроенных официальных документов ДК / Viadonau / CDNI, 7 курсов-переводов, экзамен и 5-язычный словарь"
    },
    channels: {
      title: "Информационные каналы 10 стран и Карьера на Дунае",
      sub: "Официальные порталы FIS/RIS, уровни воды, извещения NtS, стандарт ES-QIN, Schifferdienstbuch и личные дипломы"
    },
    gallery: {
      title: "Пейзажи Дуная и О программе",
      sub: "Панорамы ключевых участков Дуная, пользовательская фотогалерея и сведения о программе"
    }
  };

  const DEFAULT_STATE = {
    theme: "day",
    activeView: "home",
    heroIndex: 0,
    vessel: {
      presetId: "preset-cargo-105",
      name: "Самоходный сухогруз 105 × 11,40 м",
      eni: "ENI 04800001",
      lengthM: 105.0,
      beamM: 11.4,
      draftM: 2.5,
      airDraftM: 5.8,
      airMarginM: 0.3,
      speedDownKmh: 17.0,
      speedUpKmh: 11.5,
      fuelDownLph: 120,
      fuelUpLph: 185,
      fuelStockL: 22000
    },
    bridgeChecks: {},
    engineUnits: [
      { id: "me-port", name: "Главный двигатель ЛБ (Port ME)", currentH: 4380, lastServiceH: 4000, intervalH: 500, note: "Фильтры 2 мкм + масло 15W-40" },
      { id: "me-stbd", name: "Главный двигатель ПБ (Stbd ME)", currentH: 4375, lastServiceH: 4000, intervalH: 500, note: "Норма, t° ОЖ 85 °C" },
      { id: "dg-1", name: "Дизель-генератор № 1 (ВДГ 1)", currentH: 8940, lastServiceH: 8500, intervalH: 500, note: "Осталось 60 ч до ТО-500!" },
      { id: "dg-2", name: "Дизель-генератор № 2 (ВДГ 2)", currentH: 8610, lastServiceH: 8500, intervalH: 500, note: "В резерве АВР" },
      { id: "bow-thr", name: "Привод носовой подрульки (Bugstrahl)", currentH: 1420, lastServiceH: 1000, intervalH: 500, note: "Уровень в бачке SPJ норма" }
    ],
    certs: [
      { id: "c-1", title: "Служебная книжка (Schifferdienstbuch)", number: "Образец · Ежегодная отметка капитании", expiry: "2027-11-15" },
      { id: "c-2", title: "Медицинское свидетельство плавсостава ВВП", number: "Медкомиссия экипажа", expiry: "2027-03-10" }
    ],
    browserPhotos: [],
    examAnswers: {}
  };

  let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  let userDiskPhotos = [];
  let personalDiskDocs = [];
  let leafletMap = null;
  let mapLayerGroups = {};
  let lastPassageHtml = "";

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseRuNum(val) {
    if (typeof val === "number") return val;
    if (!val) return NaN;
    const cleaned = String(val).replace(",", ".").replace(/[^0-9.\-]/g, "");
    return parseFloat(cleaned);
  }

  async function loadInitialState() {
    try {
      const localRaw = localStorage.getItem(STORAGE_KEY);
      if (localRaw) {
        const parsed = JSON.parse(localRaw);
        state = Object.assign({}, DEFAULT_STATE, parsed, {
          vessel: Object.assign({}, DEFAULT_STATE.vessel, parsed.vessel || {})
        });
      }
    } catch (_) {}

    if (desktop && desktop.isElectron) {
      try {
        const diskState = await desktop.loadState();
        if (diskState && typeof diskState === "object") {
          state = Object.assign({}, DEFAULT_STATE, diskState, {
            vessel: Object.assign({}, DEFAULT_STATE.vessel, diskState.vessel || {})
          });
        }
        const info = await desktop.getInfo();
        if (info && $("desktop-mode-indicator")) {
          $("desktop-mode-indicator").textContent = info.isPortable
            ? `Режим: Windows Portable v${info.version}`
            : `Режим: Windows Desktop v${info.version}`;
        }
        await refreshDiskPhotos();
        await refreshPersonalDocs();
      } catch (_) {}
    }
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    if (desktop && desktop.isElectron) {
      desktop.saveState(state).catch(() => {});
    }
  }

  async function refreshDiskPhotos() {
    if (!desktop || !desktop.listUserPhotos) return;
    const res = await desktop.listUserPhotos();
    if (res && res.ok) {
      userDiskPhotos = res.photos || [];
    }
  }

  async function refreshPersonalDocs() {
    if (!desktop || !desktop.listPersonalDocs) return;
    const res = await desktop.listPersonalDocs();
    if (res && res.ok) {
      personalDiskDocs = res.docs || [];
    }
  }

  function getAllHeroScenes() {
    const custom = [
      ...userDiskPhotos.map((p) => ({
        id: p.id,
        title: p.title,
        location: "Мои снимки Дуная",
        src: p.url,
        author: "Мои фотографии Дуная",
        caption: "Пользовательская фотография из папки photos/danube."
      })),
      ...(state.browserPhotos || []).map((p) => ({
        id: p.id,
        title: p.title,
        location: "Мои снимки Дуная",
        src: p.dataUrl,
        author: "Мои фотографии Дуная",
        caption: "Добавленная фотография Дуная."
      }))
    ];
    return [...custom, ...(window.DANUBE_SCENES || [])];
  }

  // Навигация и тема
  function applyTheme() {
    document.body.setAttribute("data-theme", state.theme);
    const btn = $("btn-toggle-theme");
    if (btn) {
      btn.textContent = state.theme === "night" ? "☀️ Дневная вахта" : "🌙 Ночная рубка";
    }
  }

  function switchView(viewId, subtabId) {
    if (!VIEW_META[viewId]) viewId = "home";
    state.activeView = viewId;

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewId);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewId}`);
    });

    const meta = VIEW_META[viewId];
    $("topbar-view-title").textContent = meta.title;
    $("topbar-view-sub").textContent = meta.sub;

    if (subtabId) {
      activateSubtab(viewId, subtabId);
    }

    if (viewId === "navigator" && $("subpane-nav-map").classList.contains("active")) {
      initOrRefreshMap();
    }

    $("main-scroll").scrollTop = 0;
    persistState();
  }

  function activateSubtab(groupName, subtabId) {
    const groupBar = document.querySelector(`.subtabs[data-subtab-group="${groupName}"]`);
    if (!groupBar) return;
    groupBar.querySelectorAll(".subtab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.subtab === subtabId);
    });
    const section = $(`view-${groupName}`);
    if (section) {
      section.querySelectorAll(".subpane").forEach((p) => {
        p.classList.toggle("active", p.id === `subpane-${subtabId}`);
      });
    }
    if (subtabId === "nav-map") {
      initOrRefreshMap();
    }
  }

  // Главная панорама и сводка
  function renderHero() {
    const scenes = getAllHeroScenes();
    if (!scenes.length) return;
    const idx = ((state.heroIndex % scenes.length) + scenes.length) % scenes.length;
    const sc = scenes[idx];
    const banner = $("home-hero-banner");
    banner.style.backgroundImage = `url("${sc.src}")`;
    $("home-hero-location").textContent = sc.location;
    $("home-hero-caption").textContent = sc.caption;
    $("home-hero-credit").textContent = `${sc.title} · ${sc.author}`;
  }

  function renderHomeStatsAndVessel() {
    const atlas = window.DANUBE_ATLAS || { places: [], locks: [] };
    const bridges = window.DANUBE_BRIDGES || [];
    const docs = window.DANUBE_LIBRARY_DOCS || [];
    const engines = window.DANUBE_ENGINES || [];
    const knots = window.DANUBE_KNOTS || [];
    const dict = window.DANUBE_DICTIONARY || [];

    $("home-stats-grid").innerHTML = [
      { val: `${atlas.places.length} / 40`, lbl: "Стоянок Атласа и крупных портов (10 стран)" },
      { val: `${atlas.locks.length} / ${bridges.length}`, lbl: "Шлюзов и лимитирующих мостов с расчётом HSW" },
      { val: `${docs.length} PDF + 7`, lbl: "Встроенных офлайн-документов и русских учебников" },
      { val: `${engines.length} / ${knots.length} / ${dict.length}`, lbl: "Двигателей и ВРК · Узлов SVG · Команд на 5 языках" }
    ]
      .map(
        (s) => `<div class="panel" style="margin-bottom:0;">
          <div class="stat-value">${esc(s.val)}</div>
          <div class="stat-label">${esc(s.lbl)}</div>
        </div>`
      )
      .join("");

    const v = state.vessel;
    $("sidebar-vessel-name").textContent = v.name;
    $("sidebar-vessel-dims").textContent = `${v.lengthM}×${v.beamM.toFixed(2)} м · T ${v.draftM.toFixed(2)} м · H ${v.airDraftM.toFixed(2)} м`;

    $("home-vessel-summary").innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <tbody>
            <tr><th>Судно / идентификатор</th><td><strong>${esc(v.name)}</strong> (${esc(v.eni || "без ENI")})</td></tr>
            <tr><th>Габариты (L × B × T × H)</th><td class="mono">${v.lengthM} × ${v.beamM.toFixed(2)} м · осадка ${v.draftM.toFixed(2)} м · надводный ${v.airDraftM.toFixed(2)} м (+${v.airMarginM.toFixed(2)} м запас)</td></tr>
            <tr><th>Скорость и расход ДТ</th><td class="mono">Вниз: ${v.speedDownKmh} км/ч (${v.fuelDownLph} л/ч) · Вверх: ${v.speedUpKmh} км/ч (${v.fuelUpLph} л/ч)</td></tr>
            <tr><th>Бункер на борту</th><td class="mono">${v.fuelStockL.toLocaleString("ru-RU")} л (~${(v.fuelStockL * 0.835 / 1000).toFixed(1)} т ДТ)</td></tr>
          </tbody>
        </table>
      </div>
    `;

    const quickDocs = (window.DANUBE_LIBRARY_DOCS || []).slice(0, 4);
    $("home-quick-docs").innerHTML = quickDocs
      .map(
        (d) => `<button class="btn btn-sm" data-open-pdf="${esc(d.file)}" data-pdf-title="${esc(d.title)}">📄 ${esc(d.code)}</button>`
      )
      .join("");
  }

  // Контроль совместимости шлюзов и мостов с параметрами судна
  function evaluateLock(lock) {
    const v = state.vessel;
    const parts = String(lock.dims || "").split("×").map((s) => parseRuNum(s));
    const lockL = parts[0] || 999;
    const lockB = parts[1] || 99;
    const sillM = parseRuNum(lock.sill) || 9.9;
    const rawBr = String(lock.bridge || "");
    const lockBridgeM = rawBr.includes(">") ? 99 : parseRuNum(rawBr);

    const issues = [];
    if (v.lengthM > lockL - 2) issues.push(`Длина судна ${v.lengthM} м > рабочей длины ${lockL} м`);
    if (v.beamM > lockB - 0.35) issues.push(`Ширина ${v.beamM.toFixed(2)} м не проходит в камеру ${lockB} м`);
    if (v.draftM > sillM - 0.25) issues.push(`Осадка ${v.draftM.toFixed(2)} м критична для порога ${sillM.toFixed(2)} м`);
    if (!isNaN(lockBridgeM) && lockBridgeM < 50 && v.airDraftM + v.airMarginM > lockBridgeM) {
      issues.push(`Мост шлюза ${lockBridgeM.toFixed(2)} м ниже габарита ${(v.airDraftM + v.airMarginM).toFixed(2)} м`);
    }
    return { ok: issues.length === 0, issues };
  }

  function evaluateBridge(br, waterOffsetCm) {
    const v = state.vessel;
    const offsetM = (Number(waterOffsetCm) || 0) / 100;
    const actualClearance = br.clearanceHsw - offsetM;
    const required = v.airDraftM + v.airMarginM;
    const margin = actualClearance - v.airDraftM;
    let status = "ok";
    if (actualClearance < required) status = "blocked";
    else if (margin < v.airMarginM + 0.45) status = "tight";
    return { actualClearance, margin, status };
  }

  // 2.1 Маршрут и План перехода
  function initRouteSelectors() {
    const places = (window.DANUBE_ATLAS && window.DANUBE_ATLAS.places) || [];
    const mainPlaces = places.filter((p) => typeof p.kmValue === "number" && (!p.waterway || p.waterway === "danube"));
    const opts = mainPlaces
      .map((p) => `<option value="${esc(p.id)}">rkm ${esc(p.km)} · ${esc(p.name)} [${esc(p.country)}]</option>`)
      .join("");
    $("route-from").innerHTML = opts;
    $("route-to").innerHTML = opts;

    const idxPassau = mainPlaces.findIndex((p) => p.name.includes("Пассау") || p.kmValue <= 2226);
    const idxIzmail = mainPlaces.findIndex((p) => p.kmValue <= 150);
    if (idxPassau >= 0) $("route-from").selectedIndex = idxPassau;
    if (idxIzmail >= 0) $("route-to").selectedIndex = idxIzmail;
    syncRouteDirectionalSpeed();
    calculateRoute();
  }

  function getSelectedRoutePoints() {
    const places = (window.DANUBE_ATLAS && window.DANUBE_ATLAS.places) || [];
    const fromP = places.find((p) => p.id === $("route-from").value) || places[0];
    const toP = places.find((p) => p.id === $("route-to").value) || places[places.length - 1];
    return { fromP, toP };
  }

  function syncRouteDirectionalSpeed() {
    const { fromP, toP } = getSelectedRoutePoints();
    if (!fromP || !toP) return;
    const downstream = fromP.kmValue >= toP.kmValue;
    $("route-speed").value = downstream ? state.vessel.speedDownKmh : state.vessel.speedUpKmh;
  }

  function calculateRoute() {
    const { fromP, toP } = getSelectedRoutePoints();
    if (!fromP || !toP) return;

    const minKm = Math.min(fromP.kmValue, toP.kmValue);
    const maxKm = Math.max(fromP.kmValue, toP.kmValue);
    const distKm = Math.abs(fromP.kmValue - toP.kmValue);
    const downstream = fromP.kmValue >= toP.kmValue;
    const speed = Math.max(2, Number($("route-speed").value) || 12);
    const lockMin = Math.max(0, Number($("route-lock-min").value) || 45);
    const waterOffsetCm = Number($("route-water-offset").value) || 0;

    const locksOnRoute = ((window.DANUBE_ATLAS && window.DANUBE_ATLAS.locks) || []).filter((l) => {
      if (l.kind && l.kind !== "main") return false;
      const km = parseRuNum(l.rkm);
      return km >= minKm && km <= maxKm;
    });

    const bridgesOnRoute = (window.DANUBE_BRIDGES || []).filter(
      (b) => (!b.waterway || b.waterway === "danube") && b.rkm >= minKm && b.rkm <= maxKm
    );

    const criticalOnRoute = (window.DANUBE_CRITICAL || []).filter(
      (c) => c.kmValue >= minKm && c.kmValue <= maxKm
    );

    const sailingHours = distKm / speed;
    const lockHours = (locksOnRoute.length * lockMin) / 60;
    const totalHours = sailingHours + lockHours;

    const v = state.vessel;
    const fuelRate = downstream ? v.fuelDownLph : v.fuelUpLph;
    const tripFuelL = Math.round(sailingHours * fuelRate + locksOnRoute.length * 30);
    const fuelWithReserveL = Math.round(tripFuelL * 1.15);
    const remainingL = v.fuelStockL - tripFuelL;

    const blockedLocks = locksOnRoute.filter((l) => !evaluateLock(l).ok);
    const blockedBridges = bridgesOnRoute.filter((b) => evaluateBridge(b, waterOffsetCm).status === "blocked");
    const lowestBridge = bridgesOnRoute.reduce((acc, b) => {
      const ev = evaluateBridge(b, waterOffsetCm);
      if (!acc || ev.actualClearance < acc.ev.actualClearance) return { b, ev };
      return acc;
    }, null);

    // Проверка пересечения внешних границ Шенгена (Сербия rkm 1433–845.6, Молдова/Украина < 134.2)
    const crossesNonSchengen =
      (minKm < 1433 && maxKm > 845.6 && !(minKm >= 845.6 && maxKm <= 1433)) ||
      (minKm < 134.5 && maxKm > 134.5);

    let warningsHtml = "";
    if (blockedLocks.length > 0) {
      warningsHtml += `<div class="alert-box alert-danger"><strong>⛔ Негабарит по шлюзам (${blockedLocks.length}):</strong> ${blockedLocks
        .map((l) => `${esc(l.nameRu)} (${esc(l.dims)} м, мост ${esc(l.bridge)} м)`)
        .join("; ")}</div>`;
    }
    if (blockedBridges.length > 0) {
      warningsHtml += `<div class="alert-box alert-danger"><strong>⛔ Негабарит по мостам (${blockedBridges.length}) при ΔH = ${waterOffsetCm} см:</strong> ${blockedBridges
        .map((b) => `${esc(b.name)} (rkm ${b.rkm}, просвет ${evaluateBridge(b, waterOffsetCm).actualClearance.toFixed(2)} м)`)
        .join("; ")}</div>`;
    }
    if (blockedLocks.length === 0 && blockedBridges.length === 0) {
      warningsHtml += `<div class="alert-box alert-ok"><strong>✅ Габаритный контроль пройден:</strong> судно «${esc(
        v.name
      )}» проходит все ${locksOnRoute.length} шлюзов и ${bridgesOnRoute.length} мостов маршрута.</div>`;
    }
    if (remainingL < tripFuelL * 0.15) {
      warningsHtml += `<div class="alert-box alert-warn"><strong>⛽ Требуется бункеровка на маршруте:</strong> запас на борту (${v.fuelStockL} л) меньше расчётного расхода с 15% штурманским резервом (${fuelWithReserveL} л).</div>`;
    }
    if (crossesNonSchengen) {
      warningsHtml += `<div class="alert-box alert-warn"><strong>🛂 Пограничный и таможенный режим:</strong> маршрут пересекает внешнюю границу Шенгена (Сербия / Молдова / Украина) — подготовьте судовые списки в системе CEERIS и заложите время на КПП!</div>`;
    }

    $("route-results").innerHTML = `
      ${warningsHtml}
      <div class="grid-4" style="margin-top:10px;">
        <div class="panel" style="margin-bottom:0;">
          <div class="stat-value">${distKm.toFixed(1)} км</div>
          <div class="stat-label">${downstream ? "⬇ Вниз по течению (zu Tal)" : "⬆ Вверх против течения (zu Berg)"}</div>
        </div>
        <div class="panel" style="margin-bottom:0;">
          <div class="stat-value">${totalHours.toFixed(1)} ч (${(totalHours / 24).toFixed(1)} сут)</div>
          <div class="stat-label">Ход ${sailingHours.toFixed(1)} ч + ${locksOnRoute.length} шлюзов (${lockHours.toFixed(1)} ч)</div>
        </div>
        <div class="panel" style="margin-bottom:0;">
          <div class="stat-value">${tripFuelL.toLocaleString("ru-RU")} л</div>
          <div class="stat-label">С 15% резервом: ${fuelWithReserveL.toLocaleString("ru-RU")} л (~${(fuelWithReserveL * 0.835 / 1000).toFixed(1)} т)</div>
        </div>
        <div class="panel" style="margin-bottom:0;">
          <div class="stat-value">${lowestBridge ? lowestBridge.ev.actualClearance.toFixed(2) + " м" : "Нет мостов"}</div>
          <div class="stat-label">${lowestBridge ? "Лимит. мост: " + esc(lowestBridge.b.city) : "Свободный просвет"}</div>
        </div>
      </div>
      <div class="grid-2" style="margin-top:14px;">
        <div>
          <h4>Шлюзы на маршруте (${locksOnRoute.length})</h4>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>rkm</th><th>Шлюз</th><th>Камера, м</th><th>УКВ</th><th>Статус</th></tr></thead>
              <tbody>
                ${
                  locksOnRoute.length
                    ? locksOnRoute
                        .map((l) => {
                          const ev = evaluateLock(l);
                          return `<tr>
                            <td class="mono">${esc(l.rkm)}</td>
                            <td><strong>${esc(l.nameRu)}</strong> (${esc(l.country)})</td>
                            <td class="mono">${esc(l.dims)}</td>
                            <td class="mono">CH ${esc(l.vhf)}</td>
                            <td>${ev.ok ? '<span class="badge badge-ok">Проходит</span>' : `<span class="badge badge-danger">${esc(ev.issues[0])}</span>`}</td>
                          </tr>`;
                        })
                        .join("")
                    : '<tr><td colspan="5">На выбранном участке шлюзов нет (свободное течение).</td></tr>'
                }
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h4>Критические перекаты на маршруте (${criticalOnRoute.length})</h4>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>rkm</th><th>Участок / Перекат</th><th>Страна</th><th>Примечание</th></tr></thead>
              <tbody>
                ${
                  criticalOnRoute.length
                    ? criticalOnRoute
                        .map(
                          (c) => `<tr>
                            <td class="mono">${esc(c.km)}</td>
                            <td><strong>${esc(c.name)}</strong></td>
                            <td>${esc(c.country)}</td>
                            <td>${esc(c.note)}</td>
                          </tr>`
                        )
                        .join("")
                    : '<tr><td colspan="4">На данном участке критических перекатов из реестра нет.</td></tr>'
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    lastPassageHtml = `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>План перехода — Работа на Дунае</title>
      <style>body{font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#111}table{width:100%;border-collapse:collapse;margin:12px 0}th,td{border:1px solid #bbb;padding:6px 8px;font-size:12px;text-align:left}th{background:#eef2f6}h1{font-size:20px;margin:0 0 6px}</style></head>
      <body>
        <h1>ПЛАН ПЕРЕХОДА (PASSAGE PLAN) — РАБОТА НА ДУНАЕ</h1>
        <p><strong>Судно:</strong> ${esc(v.name)} (${esc(v.eni)}) · Габариты: ${v.lengthM} × ${v.beamM.toFixed(2)} м · Осадка T = ${v.draftM.toFixed(2)} м · Надводный габарит H = ${v.airDraftM.toFixed(2)} м</p>
        <p><strong>Маршрут:</strong> ${esc(fromP.name)} (rkm ${esc(fromP.km)}) → ${esc(toP.name)} (rkm ${esc(toP.km)}) · Дистанция: ${distKm.toFixed(1)} км (${downstream ? "вниз по течению" : "вверх против течения"})</p>
        <p><strong>Время в пути:</strong> ${totalHours.toFixed(1)} ч · <strong>Топливо (+15% резерв):</strong> ${fuelWithReserveL} л · <strong>Шлюзов:</strong> ${locksOnRoute.length} · <strong>Мостов:</strong> ${bridgesOnRoute.length}</p>
        ${$("route-results").innerHTML}
        <p style="margin-top:18px;font-size:11px;color:#555;">Сформировано в программе «Работа на Дунае» (Разработчики: Константин &amp; Antigravity)</p>
      </body></html>`;
  }

  // 2.2 Карта Leaflet
  function initOrRefreshMap() {
    if (!window.L) return;
    if (!leafletMap) {
      leafletMap = L.map("danube-map").setView([45.8, 20.2], 6);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap · Работа на Дунае"
      }).addTo(leafletMap);

      mapLayerGroups.seamark = L.tileLayer("https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png", {
        maxZoom: 18,
        opacity: 0.9
      }).addTo(leafletMap);

      // Линия фарватера Дуная из geometry
      const geom = window.DANUBE_ATLAS && window.DANUBE_ATLAS.geometry;
      if (geom && Array.isArray(geom.danube)) {
        const latlngs = geom.danube.map((pt) => [pt[1], pt[0]]);
        L.polyline(latlngs, { color: "#0284c7", weight: 3.5, opacity: 0.85 }).addTo(leafletMap);
      }

      mapLayerGroups.locks = L.layerGroup().addTo(leafletMap);
      mapLayerGroups.bridges = L.layerGroup().addTo(leafletMap);
      mapLayerGroups.ports = L.layerGroup().addTo(leafletMap);
      mapLayerGroups.critical = L.layerGroup().addTo(leafletMap);

      // Причалы с координатами для привязки rkm
      const landings = window.DANUBE_LANDINGS || [];
      function coordForRkm(rkm) {
        let best = null;
        let bestDiff = 1e9;
        for (const l of landings) {
          if (typeof l.lat === "number" && typeof l.lon === "number" && typeof l.kmValue === "number") {
            const d = Math.abs(l.kmValue - rkm);
            if (d < bestDiff) {
              bestDiff = d;
              best = [l.lat, l.lon];
            }
          }
        }
        return best;
      }

      ((window.DANUBE_ATLAS && window.DANUBE_ATLAS.locks) || []).forEach((lk) => {
        const c = coordForRkm(parseRuNum(lk.rkm));
        if (!c) return;
        L.circleMarker(c, { radius: 6.5, color: "#1e3a8a", fillColor: "#38bdf8", fillOpacity: 0.95, weight: 2 })
          .bindPopup(`<strong>Шлюз ${esc(lk.nameRu)}</strong> (${esc(lk.country)})<br>rkm ${esc(lk.rkm)} · Камера ${esc(lk.dims)} м · УКВ CH ${esc(lk.vhf)}`)
          .addTo(mapLayerGroups.locks);
      });

      (window.DANUBE_BRIDGES || []).forEach((br) => {
        const c = coordForRkm(br.rkm);
        if (!c) return;
        L.circleMarker([c[0] + 0.01, c[1] + 0.01], { radius: 5, color: "#78350f", fillColor: "#f59e0b", fillOpacity: 0.9, weight: 1.5 })
          .bindPopup(`<strong>Мост: ${esc(br.name)}</strong><br>${esc(br.city)} · rkm ${br.rkm}<br>Габарит при HSW: <strong>${br.clearanceHsw.toFixed(2)} м</strong>`)
          .addTo(mapLayerGroups.bridges);
      });

      (window.DANUBE_PORTS_HUB || []).forEach((pt) => {
        const c = coordForRkm(pt.rkm);
        if (!c) return;
        L.circleMarker(c, { radius: 6, color: "#064e3b", fillColor: "#10b981", fillOpacity: 0.92, weight: 2 })
          .bindPopup(`<strong>⚓ ${esc(pt.name)}</strong><br>rkm ${pt.rkm} (${esc(pt.bank)}) · УКВ ${esc(pt.vhf)}<br>${esc(pt.note)}`)
          .addTo(mapLayerGroups.ports);
      });

      (window.DANUBE_CRITICAL || []).forEach((cr) => {
        if (typeof cr.lat !== "number" || typeof cr.lon !== "number") return;
        L.circleMarker([cr.lat, cr.lon], { radius: 6, color: "#7f1d1d", fillColor: "#ef4444", fillOpacity: 0.9, weight: 2 })
          .bindPopup(`<strong>⚠️ Перекат: ${esc(cr.name)}</strong><br>rkm ${esc(cr.km)} (${esc(cr.country)})<br>${esc(cr.note)}`)
          .addTo(mapLayerGroups.critical);
      });

      ["locks", "bridges", "ports", "critical", "seamark"].forEach((key) => {
        const cb = $(`map-layer-${key}`);
        if (cb) {
          cb.addEventListener("change", () => {
            if (cb.checked) leafletMap.addLayer(mapLayerGroups[key]);
            else leafletMap.removeLayer(mapLayerGroups[key]);
          });
        }
      });
    }
    setTimeout(() => leafletMap.invalidateSize(), 120);
  }

  // 2.3 Шлюзы и Мосты
  function renderLocksAndBridges() {
    const offsetCm = Number($("lb-water-offset").value) || 0;
    const filter = $("lb-filter").value;
    const locks = (window.DANUBE_ATLAS && window.DANUBE_ATLAS.locks) || [];
    const bridges = window.DANUBE_BRIDGES || [];

    let lockBlockedCount = 0;
    const lockRows = locks
      .filter((l) => {
        const ev = evaluateLock(l);
        if (!ev.ok) lockBlockedCount++;
        if (filter === "issues") return !ev.ok;
        if (filter !== "all") return l.country.includes(filter);
        return true;
      })
      .map((l) => {
        const ev = evaluateLock(l);
        return `<tr>
          <td class="mono">${esc(l.rkm)}</td>
          <td><strong>${esc(l.nameRu)}</strong> <span style="color:var(--ink-muted)">(${esc(l.nameLocal)})</span></td>
          <td>${esc(l.country)}</td>
          <td class="mono">${esc(l.dims)} м (${esc(l.chambers)} кам.)</td>
          <td class="mono">${esc(l.sill)} м / мост ${esc(l.bridge)} м</td>
          <td class="mono">CH ${esc(l.vhf)}</td>
          <td>${ev.ok ? '<span class="badge badge-ok">Габарит ОК</span>' : `<span class="badge badge-danger">${esc(ev.issues.join("; "))}</span>`}</td>
        </tr>`;
      });

    let bridgeBlockedCount = 0;
    const bridgeRows = bridges
      .filter((b) => {
        const ev = evaluateBridge(b, offsetCm);
        if (ev.status === "blocked") bridgeBlockedCount++;
        if (filter === "issues") return ev.status !== "ok";
        if (filter !== "all") return b.country.includes(filter);
        return true;
      })
      .map((b) => {
        const ev = evaluateBridge(b, offsetCm);
        const badge =
          ev.status === "blocked"
            ? `<span class="badge badge-danger">НЕ ПРОХОДИТ (${ev.margin.toFixed(2)} м)</span>`
            : ev.status === "tight"
            ? `<span class="badge badge-warn">Малый запас +${ev.margin.toFixed(2)} м</span>`
            : `<span class="badge badge-ok">Запас +${ev.margin.toFixed(2)} м</span>`;
        return `<tr>
          <td class="mono">${b.rkm.toFixed(2)}</td>
          <td><strong>${esc(b.name)}</strong> (${esc(b.city)})</td>
          <td>${esc(b.country)}</td>
          <td class="mono">${b.clearanceHsw.toFixed(2)} м</td>
          <td class="mono"><strong>${ev.actualClearance.toFixed(2)} м</strong></td>
          <td>${badge}</td>
          <td>${esc(b.note)}</td>
        </tr>`;
      });

    $("lb-summary").innerHTML = `<div class="alert-box ${
      lockBlockedCount + bridgeBlockedCount > 0 ? "alert-warn" : "alert-ok"
    }">Для судна <strong>${esc(state.vessel.name)}</strong> (L=${state.vessel.lengthM} м, B=${state.vessel.beamM.toFixed(
      2
    )} м, H=${state.vessel.airDraftM.toFixed(2)} м) при поправке уровня ΔH = <strong>${offsetCm} см</strong> к ВСУ: ограничений по шлюзам — <strong>${lockBlockedCount}</strong>, по мостам — <strong>${bridgeBlockedCount}</strong>.</div>`;

    $("locks-table").innerHTML = `<thead><tr><th>rkm</th><th>Шлюз</th><th>Страна</th><th>Камера</th><th>Король / Мост</th><th>УКВ</th><th>Проверка судна</th></tr></thead><tbody>${
      lockRows.join("") || '<tr><td colspan="7">Нет объектов по выбранному фильтру.</td></tr>'
    }</tbody>`;

    $("bridges-table").innerHTML = `<thead><tr><th>rkm</th><th>Мост и город</th><th>Страна</th><th>При HSW</th><th>Факт. просвет</th><th>Запас над рубкой</th><th>Примечание</th></tr></thead><tbody>${
      bridgeRows.join("") || '<tr><td colspan="7">Нет мостов по выбранному фильтру.</td></tr>'
    }</tbody>`;
  }

  // 2.4 Squat / UKC и Конвертер
  function calcSquatAndConverter() {
    const T = Math.max(0.2, Number($("sq-draft").value) || 2.5);
    const h = Math.max(0.5, Number($("sq-depth").value) || 3.1);
    const Vkmh = Math.max(0, Number($("sq-speed").value) || 12);
    const Cb = Math.min(0.95, Math.max(0.5, Number($("sq-cb").value) || 0.82));
    const factor = $("sq-channel").value === "narrow" ? 2.0 : 1.0;

    const Vkn = Vkmh / 1.852;
    const squatM = (factor * Cb * Math.pow(Vkn, 2)) / 100;
    const dynDraft = T + squatM;
    const ukc = h - dynDraft;

    const cls = ukc < 0.25 ? "alert-danger" : ukc < 0.5 ? "alert-warn" : "alert-ok";
    $("squat-result").innerHTML = `
      <div class="alert-box ${cls}">
        <div><strong>Проседание (Squat):</strong> <span class="mono">${(squatM * 100).toFixed(1)} см (${squatM.toFixed(2)} м)</span></div>
        <div><strong>Динамическая осадка на ходу:</strong> <span class="mono">${dynDraft.toFixed(2)} м</span></div>
        <div><strong>Чистый запас под килем (UKC):</strong> <span class="mono"><strong>${(ukc * 100).toFixed(0)} см (${ukc.toFixed(2)} м)</strong></span></div>
        <div style="margin-top:6px;font-size:12.5px;">${
          ukc < 0.3
            ? "⛔ ОПАСНОСТЬ КАСАНИЯ ГРУНТА! Сбавьте ход на 3–4 км/ч — проседание уменьшится почти вдвое."
            : "✅ Безопасный запас воды под килем для речного переката."
        }</div>
      </div>
    `;

    const kmh = Number($("conv-kmh").value) || 0;
    const mm = Number($("conv-mm").value) || 0;
    const liters = Number($("conv-liters").value) || 0;
    $("converter-result").innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <tbody>
            <tr><th>Скорость ${kmh} км/ч</th><td class="mono">${(kmh / 1.852).toFixed(2)} узлов (kn) · ${(kmh / 3.6).toFixed(2)} м/с</td></tr>
            <tr><th>Сулинская отметка Mm ${mm}</th><td class="mono">≈ ${(mm * 1.852).toFixed(1)} речных км от Сулины (Mm 80 = Галац rkm 150)</td></tr>
            <tr><th>Топливо ${liters.toLocaleString("ru-RU")} л</th><td class="mono">${(liters * 0.835 / 1000).toFixed(2)} т (при ρ = 0,835) · ${(liters * 0.845 / 1000).toFixed(2)} т (при ρ = 0,845)</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  // 2.5 Знаки, Огни, УКВ, Границы и Чек-листы
  function renderSignsVhfBorders() {
    const sl = window.DANUBE_SIGNS_LIGHTS || { signs: [], vesselLights: [] };
    $("signs-visual-grid").innerHTML = sl.signs
      .map(
        (s) => `<div class="panel" style="margin-bottom:0; display:flex; gap:12px; align-items:flex-start;">
          <div class="sign-svg-box">${s.svg}</div>
          <div>
            <span class="badge badge-accent">${esc(s.code)}</span>
            <h4 style="margin-top:4px;">${esc(s.title)}</h4>
            <p style="margin:0; font-size:12.5px; color:var(--ink-secondary);">${esc(s.meaning)}</p>
          </div>
        </div>`
      )
      .join("");

    $("vessel-lights-table").innerHTML = `<thead><tr><th>Тип судна / состава</th><th>Дневной знак</th><th>Ночные огни</th><th>Статья ОППД / ВОПОГ</th></tr></thead><tbody>${sl.vesselLights
      .map(
        (l) => `<tr>
          <td><strong>${esc(l.title)}</strong></td>
          <td>${esc(l.day)}</td>
          <td>${esc(l.night)}</td>
          <td>${esc(l.article)}</td>
        </tr>`
      )
      .join("")}</tbody>`;

    const sk = window.DANUBE_SKIPPER || { vhf: [], narrowSectors: [], signals: [], borders: [], checklists: [] };
    $("vhf-and-sectors-box").innerHTML = `
      <h4>Каналы УКВ RAINWAT на Дунае</h4>
      <div class="table-wrap" style="margin-bottom:12px;">
        <table class="data-table">
          <thead><tr><th>Канал</th><th>Назначение</th><th>Режим и примечание</th></tr></thead>
          <tbody>${sk.vhf
            .map((v) => `<tr><td class="mono"><strong>CH ${esc(v.ch)}</strong></td><td>${esc(v.usage)}</td><td>${esc(v.note)}</td></tr>`)
            .join("")}</tbody>
        </table>
      </div>
      <h4>Узкости с односторонним движением / обязательным докладом</h4>
      <div class="table-wrap" style="margin-bottom:12px;">
        <table class="data-table">
          <thead><tr><th>rkm</th><th>Участок</th><th>Правило прохода</th></tr></thead>
          <tbody>${sk.narrowSectors
            .map((n) => `<tr><td class="mono">${esc(n.rkm)}</td><td><strong>${esc(n.name)}</strong></td><td>${esc(n.rule)}</td></tr>`)
            .join("")}</tbody>
        </table>
      </div>
      <h4>Звуковые сигналы судов (ОППД / CEVNI)</h4>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Сигнал</th><th>Значение</th></tr></thead>
          <tbody>${sk.signals
            .map((s) => `<tr><td class="mono"><strong>${esc(s.pattern)}</strong></td><td>${esc(s.meaning)}</td></tr>`)
            .join("")}</tbody>
        </table>
      </div>
    `;

    $("borders-table").innerHTML = `<thead><tr><th>rkm</th><th>Граница</th><th>Порт / КПП</th><th>Режим</th><th>УКВ</th><th>Процедура</th></tr></thead><tbody>${sk.borders
      .map(
        (b) => `<tr>
          <td class="mono">${esc(b.rkm)}</td>
          <td><strong>${esc(b.country)}</strong></td>
          <td>${esc(b.port)}</td>
          <td><span class="badge ${b.regime.includes("Внешняя") || b.regime.includes("обязательный") ? "badge-warn" : "badge-ok"}">${esc(b.regime)}</span></td>
          <td class="mono">CH ${esc(b.vhf)}</td>
          <td>${esc(b.note)}</td>
        </tr>`
      )
      .join("")}</tbody>`;

    renderBridgeChecklists();
  }

  function renderBridgeChecklists() {
    const lists = (window.DANUBE_SKIPPER && window.DANUBE_SKIPPER.checklists) || [];
    $("bridge-checklists-box").innerHTML = lists
      .map((cl) => {
        const itemsHtml = cl.items
          .map((item, idx) => {
            const key = `${cl.id}-${idx}`;
            const checked = !!state.bridgeChecks[key];
            return `<label class="check-item ${checked ? "done" : ""}">
              <input type="checkbox" data-check-key="${esc(key)}" ${checked ? "checked" : ""} />
              <span>${esc(item)}</span>
            </label>`;
          })
          .join("");
        return `<div style="margin-bottom:14px;"><h4>${esc(cl.title)}</h4>${itemsHtml}</div>`;
      })
      .join("");
  }

  // 3. МЕХАНИКУ
  function renderEnginesList() {
    const q = ($("engine-filter-input").value || "").trim().toLowerCase();
    const list = (window.DANUBE_ENGINES || []).filter(
      (e) =>
        !q ||
        e.brand.toLowerCase().includes(q) ||
        e.model.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        e.danubeNotes.toLowerCase().includes(q)
    );
    $("engines-cards-list").innerHTML = list
      .map(
        (e) => `<div class="panel">
          <div class="panel-header">
            <div>
              <span class="badge badge-accent">${esc(e.brand)}</span>
              <h3 style="margin-top:4px;">${esc(e.model)}</h3>
              <div style="font-size:12.5px; color:var(--ink-muted);">${esc(e.category)}</div>
            </div>
            <div class="mono" style="text-align:right; font-size:13px;">
              <div><strong>${esc(e.powerKw)}</strong></div>
              <div style="color:var(--ink-muted);">${esc(e.rpm)}</div>
            </div>
          </div>
          <div class="table-wrap" style="margin-bottom:10px;">
            <table class="data-table">
              <tbody>
                <tr><th style="width:210px;">Масло и рабочее давление</th><td>${esc(e.oilSpec)}</td></tr>
                <tr><th>Охлаждение и температуры</th><td>${esc(e.coolantSpec)}</td></tr>
                <tr><th>Выхлоп / Зазоры / Контроль</th><td>Выхлоп: ${esc(e.exhaustTemp)} · Зазоры / узел: ${esc(e.valveClearance)}</td></tr>
                <tr><th>Регламент обслуживания</th><td>${esc(e.serviceIntervals)}</td></tr>
              </tbody>
            </table>
          </div>
          <div class="alert-box alert-warn" style="margin-bottom:0;"><strong>💡 Практика эксплуатации на Дунае:</strong> ${esc(e.danubeNotes)}</div>
        </div>`
      )
      .join("");
  }

  function calcEngineerBunkerAndSfoc() {
    const volT = Math.max(0, Number($("bk-vol").value) || 0);
    const rho15 = Math.max(0.75, Math.min(0.95, Number($("bk-rho15").value) || 0.835));
    const temp = Number($("bk-temp").value) || 15;
    const billedTons = Number($("bk-billed-tons").value) || 0;

    // Температурная коррекция плотности дизельного топлива ASTM D1250 (~0.00065 кг/л на 1 °C)
    const rhoActual = rho15 - 0.00065 * (temp - 15);
    const massTons = (volT * rhoActual) / 1000;
    const volAt15 = (massTons * 1000) / rho15;
    const diffKg = (massTons - billedTons) * 1000;
    const cdniFeeEur = (volT / 1000) * 8.5;

    $("bunker-calc-result").innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <tbody>
            <tr><th>Фактическая плотность при ${temp.toFixed(1)} °C</th><td class="mono"><strong>${rhoActual.toFixed(4)} кг/л</strong></td></tr>
            <tr><th>Объём, приведённый к +15 °C</th><td class="mono">${Math.round(volAt15).toLocaleString("ru-RU")} л</td></tr>
            <tr><th>Фактическая принятая масса ДТ</th><td class="mono"><strong>${massTons.toFixed(3)} метрических тонн</strong> (${Math.round(massTons * 1000).toLocaleString("ru-RU")} кг)</td></tr>
            <tr><th>Расхождение с накладной (${billedTons.toFixed(2)} т)</th><td class="mono"><span class="badge ${Math.abs(diffKg) > 120 ? "badge-danger" : "badge-ok"}">${diffKg >= 0 ? "+" : ""}${Math.round(diffKg)} кг</span></td></tr>
            <tr><th>Утилизационный сбор SPE-CDNI 3.0 (8,50 € / 1000 л)</th><td class="mono"><strong>${cdniFeeEur.toFixed(2)} €</strong> (списывается с ECO-ID при бункеровке)</td></tr>
          </tbody>
        </table>
      </div>
    `;

    const kw = Math.max(1, Number($("sfoc-kw").value) || 650);
    const g = Math.max(150, Number($("sfoc-g").value) || 205);
    const stock = Math.max(0, Number($("sfoc-stock").value) || 18000);
    const kgPerHour = (kw * g) / 1000;
    const lPerHour = kgPerHour / 0.835;
    const hoursAutonomy = lPerHour > 0 ? stock / lPerHour : 0;

    $("sfoc-calc-result").innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <tbody>
            <tr><th>Часовой расход топлива</th><td class="mono"><strong>${lPerHour.toFixed(1)} л/ч</strong> (${kgPerHour.toFixed(1)} кг/ч)</td></tr>
            <tr><th>Суточный расход (24 ч хода)</th><td class="mono">${Math.round(lPerHour * 24).toLocaleString("ru-RU")} л/сут (${((kgPerHour * 24) / 1000).toFixed(2)} т/сут)</td></tr>
            <tr><th>Автономность при запасе ${stock.toLocaleString("ru-RU")} л</th><td class="mono"><strong>${hoursAutonomy.toFixed(1)} моточасов</strong> (${(hoursAutonomy / 24).toFixed(1)} суток; с 15% резервом: ${(hoursAutonomy * 0.85).toFixed(1)} ч)</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  function renderTroubleshootingAndMaintenance() {
    $("troubleshooting-list").innerHTML = (window.DANUBE_TROUBLESHOOTING || [])
      .map(
        (t) => `<div class="panel">
          <div class="panel-header">
            <h4>🚨 ${esc(t.symptom)}</h4>
            <span class="badge ${t.urgency === "Аварийно" || t.urgency === "Критично" ? "badge-danger" : "badge-warn"}">${esc(t.urgency)}</span>
          </div>
          <div class="grid-2" style="margin-bottom:0;">
            <div>
              <strong>Возможные причины на реке:</strong>
              <ul>${t.causes.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
            </div>
            <div>
              <strong>Немедленные действия механика и мостика:</strong>
              <ol>${t.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ol>
            </div>
          </div>
        </div>`
      )
      .join("");

    $("maintenance-schedules-box").innerHTML = (window.DANUBE_MAINTENANCE_SCHEDULES || [])
      .map(
        (m) => `<div style="margin-bottom:14px;">
          <span class="badge badge-accent">${esc(m.interval)}</span>
          <h4 style="margin-top:4px;">${esc(m.title)}</h4>
          <ul style="padding-left:18px; margin:4px 0;">${m.tasks.map((tk) => `<li>${esc(tk)}</li>`).join("")}</ul>
        </div>`
      )
      .join("");

    renderEngineHoursTracker();
  }

  function renderEngineHoursTracker() {
    $("engine-hours-tracker").innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Агрегат МО</th><th>Моточасы</th><th>До ТО</th><th>Действие</th></tr></thead>
          <tbody>
            ${state.engineUnits
              .map((u, idx) => {
                const elapsed = u.currentH - u.lastServiceH;
                const left = u.intervalH - elapsed;
                const badge =
                  left <= 0
                    ? `<span class="badge badge-danger">Просрочено ${Math.abs(left)} ч!</span>`
                    : left <= 75
                    ? `<span class="badge badge-warn">Через ${left} ч</span>`
                    : `<span class="badge badge-ok">Запас ${left} ч</span>`;
                return `<tr>
                  <td><strong>${esc(u.name)}</strong><div style="font-size:11.5px;color:var(--ink-muted);">${esc(u.note)}</div></td>
                  <td><input type="number" class="mono" data-eng-idx="${idx}" value="${u.currentH}" style="width:92px;padding:4px 6px;" /></td>
                  <td>${badge}</td>
                  <td><button class="btn btn-sm" data-eng-serviced="${idx}">ТО выполнено</button></td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // 4. МАТРОСУ И БОЦМАНУ
  function renderDeckhandModule() {
    $("knots-grid").innerHTML = (window.DANUBE_KNOTS || [])
      .map(
        (k) => `<div class="panel" style="margin-bottom:0;">
          <div class="panel-header">
            <div>
              <h4>${esc(k.nameRu)}</h4>
              <div style="font-size:12px; color:var(--ink-muted);">DE: <strong>${esc(k.nameDe)}</strong> · EN: ${esc(k.nameEn)}</div>
            </div>
            <span class="badge badge-accent">${esc(k.difficulty)}</span>
          </div>
          <div class="knot-svg-box">${k.svg}</div>
          <ol style="padding-left:18px; margin:0 0 10px 0; font-size:13px;">
            ${k.steps.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ol>
          <p style="font-size:12.5px; margin-bottom:6px;"><strong>Применение на Дунае:</strong> ${esc(k.danubeUse)}</p>
          <div class="alert-box alert-danger" style="margin-bottom:0; padding:7px 10px; font-size:12.5px;"><strong>⚠️ Частая ошибка:</strong> ${esc(k.mistake)}</div>
        </div>`
      )
      .join("");

    const sm = window.DANUBE_SEAMANSHIP || { mooringDiagramSvg: "", bargeCouplingSvg: "", guides: [] };
    $("mooring-svg-container").innerHTML = sm.mooringDiagramSvg;
    $("barge-svg-container").innerHTML = sm.bargeCouplingSvg;
    $("seamanship-guides-list").innerHTML = sm.guides
      .map(
        (g) => `<div class="panel">
          <h3>${esc(g.title)}</h3>
          <ul>${g.points.map((pt) => `<li style="margin-bottom:6px;">${esc(pt)}</li>`).join("")}</ul>
        </div>`
      )
      .join("");
  }

  // 5. ПОРТЫ, СТОЯНКИ И ПРЕДПРИЯТИЯ
  const SERVICE_LABELS = {
    bunker: "⛽ Бункер ДТ",
    water: "💧 Питьевая вода",
    bilge: "♻️ Сдача Bilge/CDNI",
    power: "🔌 Береговое питание",
    cranes: "🏗 Краны / ЖД",
    border: "🛂 Пограничный КПП",
    winter: "❄️ Зимний затон"
  };

  function renderMajorPorts() {
    const country = $("ports-country-filter").value;
    const srv = $("ports-service-filter").value;
    const q = ($("ports-search-input").value || "").trim().toLowerCase();

    const list = (window.DANUBE_PORTS_HUB || []).filter((p) => {
      if (country !== "ALL" && p.country !== country) return false;
      if (srv !== "ALL" && !(p.services || []).includes(srv)) return false;
      if (q && !`${p.name} ${p.rkm} ${p.locode} ${p.note} ${p.operator}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $("major-ports-list").innerHTML = list.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>rkm / Берег</th><th>Порт и UN/LOCODE</th><th>Макс. осадка / УКВ</th><th>Доступные сервисы для судна</th><th>Оператор и особенности захода</th></tr></thead>
          <tbody>${list
            .map(
              (p) => `<tr>
                <td class="mono"><strong>${p.rkm.toFixed(1)}</strong><br>${esc(p.bank)} · ${esc(p.country)}</td>
                <td><strong>${esc(p.name)}</strong><br><span class="badge">${esc(p.locode)}</span> <span style="font-size:12px;color:var(--ink-muted);">${esc(p.kind)}</span></td>
                <td class="mono">T ≤ ${p.maxDraftM.toFixed(2)} м<br>CH ${esc(p.vhf)}</td>
                <td>${(p.services || []).map((s) => `<span class="badge badge-accent" style="margin:2px;">${esc(SERVICE_LABELS[s] || s)}</span>`).join(" ")}</td>
                <td><strong>${esc(p.operator)}</strong><br>${esc(p.note)}</td>
              </tr>`
            )
            .join("")}</tbody>
        </table></div>`
      : '<div class="alert-box alert-warn">По заданному фильтру порты не найдены.</div>';
  }

  function renderAtlasUniversalTable() {
    const kind = $("atlas-kind-filter").value;
    const q = ($("atlas-search-input").value || "").trim().toLowerCase();

    if (kind === "places") {
      const rows = ((window.DANUBE_ATLAS && window.DANUBE_ATLAS.places) || [])
        .filter((p) => !q || `${p.name} ${p.km} ${p.country} ${p.notes || ""} ${p.berth || ""}`.toLowerCase().includes(q))
        .map(
          (p) => `<tr>
            <td class="mono">${esc(p.km)} ${esc(p.kmUnit || "rkm")}</td>
            <td>${esc(p.bank || "—")}</td>
            <td><strong>${esc(p.name)}</strong></td>
            <td>${esc(p.country)}</td>
            <td>${esc(p.type || "")} ${p.berth ? "· " + esc(p.berth) : ""}</td>
            <td>${esc(p.notes || "")}</td>
          </tr>`
        );
      $("atlas-universal-table").innerHTML = `<thead><tr><th>Отметка</th><th>Берег</th><th>Пункт</th><th>Страна</th><th>Тип / Причал</th><th>Примечание</th></tr></thead><tbody>${rows.join("")}</tbody>`;
    } else if (kind === "pontoons") {
      const rows = (window.DANUBE_PONTOONS || [])
        .filter((p) => !q || `${p.city} ${p.name} ${p.km} ${p.operator || ""}`.toLowerCase().includes(q))
        .map(
          (p) => `<tr>
            <td class="mono">${esc(p.km)}</td>
            <td>${esc(p.bank)}</td>
            <td><strong>${esc(p.city)} — ${esc(p.name)}</strong></td>
            <td>${esc(p.country)}</td>
            <td>${esc(p.operator || "—")}</td>
            <td>${esc(p.landmarks || "")} ${esc(p.notes || "")}</td>
          </tr>`
        );
      $("atlas-universal-table").innerHTML = `<thead><tr><th>rkm</th><th>Берег</th><th>Город и понтон</th><th>Страна</th><th>Оператор</th><th>Ориентиры</th></tr></thead><tbody>${rows.join("")}</tbody>`;
    } else if (kind === "critical") {
      const rows = (window.DANUBE_CRITICAL || [])
        .filter((c) => !q || `${c.name} ${c.stretch} ${c.km} ${c.note}`.toLowerCase().includes(q))
        .map(
          (c) => `<tr>
            <td class="mono"><strong>${esc(c.km)}</strong></td>
            <td>${esc(c.country)}</td>
            <td><strong>${esc(c.name)}</strong> (${esc(c.stretch)})</td>
            <td>${esc(c.note)}</td>
          </tr>`
        );
      $("atlas-universal-table").innerHTML = `<thead><tr><th>rkm</th><th>Страна</th><th>Критический перекат</th><th>Навигационная характеристика</th></tr></thead><tbody>${rows.join("")}</tbody>`;
    } else {
      const rows = (window.DANUBE_CONTACTS || [])
        .filter((c) => !q || `${c.org} ${c.role} ${c.country} ${c.note}`.toLowerCase().includes(q))
        .map(
          (c) => `<tr>
            <td>${esc(c.country)}</td>
            <td><strong>${esc(c.org)}</strong></td>
            <td>${esc(c.role)}</td>
            <td class="mono">${c.vhf ? "CH " + esc(c.vhf) : "—"} ${c.phone ? "· " + esc(c.phone) : ""}</td>
            <td>${esc(c.note)}</td>
          </tr>`
        );
      $("atlas-universal-table").innerHTML = `<thead><tr><th>Страна</th><th>Служба / Шлюз / Капитания</th><th>Роль</th><th>УКВ / Телефон</th><th>Примечание</th></tr></thead><tbody>${rows.join("")}</tbody>`;
    }
  }

  function renderEnterprises() {
    const tp = $("ent-type-filter").value;
    const items = (window.DANUBE_ENTERPRISES || []).filter((e) => tp === "ALL" || e.type === tp);
    $("enterprises-grid").innerHTML = items
      .map(
        (e) => `<div class="panel" style="margin-bottom:0;">
          <div class="panel-header">
            <span class="badge badge-accent">${esc(e.type)}</span>
            <span class="badge">${esc(e.country)} · ${esc(e.city)}</span>
          </div>
          <h4>${esc(e.name)}</h4>
          <p style="font-size:13px;">${esc(e.services)}</p>
          <p style="font-size:12.5px; color:var(--ink-muted); margin-bottom:10px;">${esc(e.note)}</p>
          <button class="btn btn-sm" data-ext-url="${esc(e.url)}">🌐 Открыть сайт предприятия</button>
        </div>`
      )
      .join("");
  }

  // 6. БИБЛИОТЕКА PDF, РУССКИЕ УЧЕБНИКИ, ЭКЗАМЕН И СЛОВАРЬ
  function openOfficialOrPersonalDoc(filePath, title, external) {
    if (desktop && desktop.isElectron) {
      desktop.openDoc({ file: filePath, title, external: !!external });
    } else {
      window.open(filePath, "_blank", "noopener");
    }
  }

  function renderPdfLibrary() {
    const role = $("pdf-role-filter").value;
    const docs = (window.DANUBE_LIBRARY_DOCS || []).filter(
      (d) => role === "ALL" || d.role === role || d.role === "Все службы"
    );

    if (personalDiskDocs.length > 0) {
      $("personal-docs-section").innerHTML = `
        <div class="panel" style="background:var(--bg-subtle);">
          <h4>📂 Ваши добавленные судовые документы и инструкции (${personalDiskDocs.length})</h4>
          <div class="btn-row">
            ${personalDiskDocs
              .map(
                (pd) => `<button class="btn btn-sm" data-open-pdf="${esc(pd.path)}" data-pdf-title="${esc(pd.title)}">📄 ${esc(pd.title)} (${esc(pd.ext)}, ${esc(pd.sizeMb)} МБ)</button>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else {
      $("personal-docs-section").innerHTML = "";
    }

    $("official-pdfs-grid").innerHTML = docs
      .map(
        (d) => `<div class="panel" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div class="panel-header">
              <span class="badge badge-accent">${esc(d.code)}</span>
              <span class="badge badge-ok">${esc(d.lang)} · ${esc(d.sizeMb)}</span>
            </div>
            <h4>${esc(d.title)}</h4>
            <div style="font-size:12px; color:var(--ink-muted); margin-bottom:8px;">Издатель: ${esc(d.issuer)} (${esc(d.year)}) · Служба: ${esc(d.role)}</div>
            <p style="font-size:13px;">${esc(d.summary)}</p>
          </div>
          <div class="btn-row" style="margin-top:8px;">
            <button class="btn btn-primary btn-sm" data-open-pdf="${esc(d.file)}" data-pdf-title="${esc(d.title)}">📖 Читать офлайн (встроенный PDF)</button>
            <button class="btn btn-sm" data-open-pdf-ext="${esc(d.file)}" data-pdf-title="${esc(d.title)}">Внешний PDF</button>
            <button class="btn btn-sm" data-ext-url="${esc(d.sourceUrl)}">Источник</button>
          </div>
        </div>`
      )
      .join("");
  }

  function renderTextbooks() {
    const role = $("textbook-role-filter").value;
    const books = (window.DANUBE_TEXTBOOKS || []).filter((t) => role === "ALL" || t.role === role);
    $("textbooks-container").innerHTML = books
      .map(
        (b) => `<div class="panel">
          <div class="panel-header">
            <span class="badge badge-accent">${esc(b.badge)}</span>
            <span class="badge">${esc(b.role)}</span>
          </div>
          <h3>${esc(b.title)}</h3>
          <div style="font-size:12px; color:var(--ink-muted); margin-bottom:12px;">Источник перевода и адаптации: ${esc(b.sourceNote)}</div>
          ${b.chapters
            .map(
              (ch) => `<div style="margin-bottom:12px; padding:11px 14px; background:var(--bg-subtle); border-radius:8px;">
                <h4 style="margin-bottom:4px;">${esc(ch.heading)}</h4>
                <p style="margin:0; white-space:pre-line;">${esc(ch.body)}</p>
              </div>`
            )
            .join("")}
        </div>`
      )
      .join("");
  }

  function renderExam() {
    const role = $("exam-role-filter").value;
    const allQ = window.DANUBE_EXAM_QUESTIONS || [];
    const filtered = allQ
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => role === "ALL" || item.role === role);

    let answered = 0;
    let correct = 0;
    filtered.forEach(({ item, idx }) => {
      if (state.examAnswers[idx] !== undefined) {
        answered++;
        if (state.examAnswers[idx] === item.answer) correct++;
      }
    });

    $("exam-score-bar").innerHTML = `<div class="alert-box alert-ok">Отвечено: <strong>${answered} из ${filtered.length}</strong> · Правильных ответов: <strong>${correct}</strong></div>`;

    $("exam-questions-list").innerHTML = filtered
      .map(({ item, idx }, num) => {
        const chosen = state.examAnswers[idx];
        return `<div class="panel">
          <div class="panel-header">
            <strong>Вопрос ${num + 1}. ${esc(item.q)}</strong>
            <span class="badge badge-accent">${esc(item.role)}</span>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${item.options
              .map((opt, oIdx) => {
                let style = "";
                if (chosen !== undefined) {
                  if (oIdx === item.answer) style = "background:var(--ok-bg); border-color:var(--ok); font-weight:700;";
                  else if (oIdx === chosen) style = "background:var(--danger-bg); border-color:var(--danger);";
                }
                return `<button class="btn" style="justify-content:flex-start; text-align:left; ${style}" data-exam-q="${idx}" data-exam-opt="${oIdx}">${oIdx + 1}) ${esc(opt)}</button>`;
              })
              .join("")}
          </div>
          ${
            chosen !== undefined
              ? `<div class="alert-box ${chosen === item.answer ? "alert-ok" : "alert-warn"}" style="margin-top:10px; margin-bottom:0;">${
                  chosen === item.answer ? "✅ Верно! " : "❌ Разбор: "
                }${esc(item.explain)}</div>`
              : ""
          }
        </div>`;
      })
      .join("");
  }

  function renderDictionary() {
    const cat = $("dict-cat-filter").value;
    const q = ($("dict-search-input").value || "").trim().toLowerCase();
    const rows = (window.DANUBE_DICTIONARY || [])
      .filter((d) => {
        if (cat !== "ALL" && d.cat !== cat) return false;
        if (q && !`${d.ru} ${d.de} ${d.en} ${d.ro} ${d.sr}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .map(
        (d) => `<tr>
          <td><span class="badge">${esc(d.cat)}</span></td>
          <td><strong>${esc(d.ru)}</strong></td>
          <td><strong>${esc(d.de)}</strong></td>
          <td>${esc(d.en)}</td>
          <td>${esc(d.ro)}</td>
          <td>${esc(d.sr)}</td>
        </tr>`
      );
    $("dictionary-table").innerHTML = `<thead><tr><th>Раздел</th><th>Русский</th><th>Deutsch (Рейн/Дунай)</th><th>English</th><th>Română</th><th>Srpski</th></tr></thead><tbody>${
      rows.join("") || '<tr><td colspan="6">Термины не найдены.</td></tr>'
    }</tbody>`;
  }

  // 7. ИНФО-КАНАЛЫ, КАРЬЕРА И ЛИЧНЫЕ ДОКУМЕНТЫ
  function renderChannelsAndCareer() {
    const q = ($("channels-search-input").value || "").trim().toLowerCase();
    const items = (window.DANUBE_INFO_CHANNELS || []).filter(
      (c) => !q || `${c.group} ${c.title} ${c.desc} ${c.country}`.toLowerCase().includes(q)
    );
    const groups = {};
    items.forEach((c) => {
      if (!groups[c.group]) groups[c.group] = [];
      groups[c.group].push(c);
    });

    $("info-channels-container").innerHTML = Object.entries(groups)
      .map(
        ([grp, list]) => `<div style="margin-bottom:18px;">
          <h4>${esc(grp)}</h4>
          <div class="grid-2">
            ${list
              .map(
                (c) => `<div class="panel" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between;">
                  <div>
                    <div class="panel-header">
                      <span class="badge badge-accent">${esc(c.country)}</span>
                      <span class="badge">${esc(c.role)}</span>
                    </div>
                    <h4>${esc(c.title)}</h4>
                    <p style="font-size:13px;">${esc(c.desc)}</p>
                  </div>
                  <div>
                    <button class="btn btn-sm btn-primary" data-ext-url="${esc(c.url)}">🌐 Открыть канал</button>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");

    const car = window.DANUBE_CAREER || { ranks: [], practicalTips: [] };
    $("career-ranks-table").innerHTML = `<thead><tr><th>Должность на Дунае (RU / DE)</th><th>Уровень ES-QIN</th><th>Требования и плавценз</th><th>Обязанности на борту</th></tr></thead><tbody>${car.ranks
      .map(
        (r) => `<tr>
          <td><strong>${esc(r.rank)}</strong></td>
          <td><span class="badge badge-accent">${esc(r.level)}</span></td>
          <td>${esc(r.req)}</td>
          <td>${esc(r.duties)}</td>
        </tr>`
      )
      .join("")}</tbody>`;

    $("career-tips-box").innerHTML = car.practicalTips
      .map((t) => `<div class="alert-box alert-ok">${esc(t)}</div>`)
      .join("");

    renderCertsTracker();
  }

  function renderCertsTracker() {
    const now = Date.now();
    $("certs-list-box").innerHTML = state.certs.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr><th>Документ / Сертификат</th><th>Номер / Примечание</th><th>Срок действия</th><th>Статус</th><th></th></tr></thead>
          <tbody>${state.certs
            .map((c, idx) => {
              const expMs = c.expiry ? Date.parse(c.expiry) : NaN;
              const days = isNaN(expMs) ? null : Math.ceil((expMs - now) / 86400000);
              let badge = '<span class="badge">Бессрочно</span>';
              if (days !== null) {
                if (days < 0) badge = `<span class="badge badge-danger">Истёк (${Math.abs(days)} дн. назад)</span>`;
                else if (days <= 90) badge = `<span class="badge badge-warn">Истекает через ${days} дн.</span>`;
                else badge = `<span class="badge badge-ok">Действителен (${days} дн.)</span>`;
              }
              return `<tr>
                <td><strong>${esc(c.title)}</strong></td>
                <td>${esc(c.number)}</td>
                <td class="mono">${esc(c.expiry || "—")}</td>
                <td>${badge}</td>
                <td><button class="btn btn-sm" data-del-cert="${idx}">Удалить</button></td>
              </tr>`;
            })
            .join("")}</tbody>
        </table></div>`
      : '<p style="color:var(--ink-muted);">Список личных документов пуст. Добавьте свои сертификаты выше.</p>';
  }

  // 8. ФОТОГАЛЕРЕЯ ДУНАЯ И ПОЛЬЗОВАТЕЛЬСКИЕ ФОТО
  function renderPhotoGallery() {
    const uPhotos = [
      ...userDiskPhotos.map((p) => ({ title: p.title, src: p.url, author: "Мои фотографии Дуная", meta: p.filename })),
      ...(state.browserPhotos || []).map((p) => ({ title: p.title, src: p.dataUrl, author: "Мои фотографии Дуная", meta: "Добавлено пользователем" }))
    ];

    if (uPhotos.length > 0) {
      $("user-photos-section").innerHTML = `
        <h4 style="margin-bottom:10px;">🌟 Добавленные фотографии Дуная (${uPhotos.length})</h4>
        <div class="photo-grid">
          ${uPhotos
            .map(
              (p, i) => `<div class="photo-card">
                <img src="${esc(p.src)}" alt="${esc(p.title)}" />
                <div class="photo-card-body">
                  <div>
                    <strong>${esc(p.title)}</strong>
                    <div style="font-size:12px; color:var(--accent); font-weight:700; margin-top:2px;">📸 ${esc(p.author)}</div>
                  </div>
                  <button class="btn btn-sm" data-set-hero="${i}">Сделать главным фоном</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else {
      $("user-photos-section").innerHTML = `
        <div class="alert-box alert-ok">
          <strong>📸 Ваша фотоколлекция Дуная:</strong> нажмите <em>«Добавить свои фото Дуная»</em> (или скопируйте снимки в папку <code>photos/danube/</code> рядом с программой) — они появятся здесь и на главной панораме приложения.
        </div>
      `;
    }

    const offset = uPhotos.length;
    $("builtin-photos-grid").innerHTML = (window.DANUBE_SCENES || [])
      .map(
        (sc, idx) => `<div class="photo-card">
          <img src="${esc(sc.src)}" alt="${esc(sc.title)}" />
          <div class="photo-card-body">
            <div>
              <span class="badge badge-accent">${esc(sc.location)}</span>
              <h4 style="margin-top:6px;">${esc(sc.title)}</h4>
              <p style="font-size:12.5px; color:var(--ink-secondary); margin-bottom:4px;">${esc(sc.caption)}</p>
            </div>
            <button class="btn btn-sm" data-set-hero="${offset + idx}">Установить на Главную</button>
          </div>
        </div>`
      )
      .join("");
  }

  // Глобальный быстрый поиск Ctrl+K по всем базам
  function runGlobalSearch(rawQuery) {
    const box = $("global-search-results");
    const q = (rawQuery || "").trim().toLowerCase();
    if (q.length < 2) {
      box.style.display = "none";
      return;
    }

    const hits = [];
    const pushHit = (cat, title, meta, action) => {
      if (hits.length < 28) hits.push({ cat, title, meta, action });
    };

    (window.DANUBE_PORTS_HUB || []).forEach((p) => {
      if (`${p.name} ${p.rkm} ${p.locode} ${p.note}`.toLowerCase().includes(q)) {
        pushHit("Порт Дуная", `${p.name} (rkm ${p.rkm})`, `${p.country} · УКВ ${p.vhf} · T ≤ ${p.maxDraftM} м`, () => {
          switchView("ports", "ports-major");
          $("ports-search-input").value = p.name.split(" ")[0];
          renderMajorPorts();
        });
      }
    });

    ((window.DANUBE_ATLAS && window.DANUBE_ATLAS.locks) || []).forEach((l) => {
      if (`${l.nameRu} ${l.nameLocal} ${l.rkm}`.toLowerCase().includes(q)) {
        pushHit("Шлюз", `Шлюз ${l.nameRu} (${l.nameLocal})`, `rkm ${l.rkm} · Камера ${l.dims} м · УКВ CH ${l.vhf}`, () => {
          switchView("navigator", "nav-locks-bridges");
        });
      }
    });

    (window.DANUBE_BRIDGES || []).forEach((b) => {
      if (`${b.name} ${b.city} ${b.rkm}`.toLowerCase().includes(q)) {
        pushHit("Мост", `${b.name} (${b.city})`, `rkm ${b.rkm} · HSW ${b.clearanceHsw} м`, () => {
          switchView("navigator", "nav-locks-bridges");
        });
      }
    });

    (window.DANUBE_ENGINES || []).forEach((e) => {
      if (`${e.brand} ${e.model} ${e.danubeNotes}`.toLowerCase().includes(q)) {
        pushHit("Механику · Двигатель/ВРК", e.model, `${e.powerKw} · ${e.category}`, () => {
          switchView("engineer", "eng-engines");
          $("engine-filter-input").value = e.brand;
          renderEnginesList();
        });
      }
    });

    (window.DANUBE_KNOTS || []).forEach((k) => {
      if (`${k.nameRu} ${k.nameDe} ${k.nameEn}`.toLowerCase().includes(q)) {
        pushHit("Матросу · Узел", k.nameRu, `DE: ${k.nameDe} · EN: ${k.nameEn}`, () => {
          switchView("deckhand", "deck-knots");
        });
      }
    });

    (window.DANUBE_LIBRARY_DOCS || []).forEach((d) => {
      if (`${d.title} ${d.code} ${d.summary}`.toLowerCase().includes(q)) {
        pushHit("Офлайн PDF", d.title, `${d.code} · ${d.lang}`, () => {
          switchView("library", "lib-pdfs");
          openOfficialOrPersonalDoc(d.file, d.title, false);
        });
      }
    });

    (window.DANUBE_DICTIONARY || []).forEach((d) => {
      if (`${d.ru} ${d.de} ${d.en} ${d.ro} ${d.sr}`.toLowerCase().includes(q)) {
        pushHit("5-язычный словарь", `${d.ru} — ${d.de}`, `EN: ${d.en} · RO: ${d.ro} · SR: ${d.sr}`, () => {
          switchView("library", "lib-dict");
          $("dict-search-input").value = q;
          renderDictionary();
        });
      }
    });

    (window.DANUBE_ENTERPRISES || []).forEach((e) => {
      if (`${e.name} ${e.city} ${e.services}`.toLowerCase().includes(q)) {
        pushHit(e.type, e.name, `${e.country} · ${e.city}`, () => {
          switchView("ports", "ports-enterprises");
        });
      }
    });

    if (!hits.length) {
      box.innerHTML = '<div class="search-item"><div class="search-item-meta">Ничего не найдено. Попробуйте: «Измаил», «Габчиково», «Caterpillar», «булинь», «ОППД», «Schottel»...</div></div>';
      box.style.display = "block";
      return;
    }

    box.innerHTML = hits
      .map(
        (h, i) => `<div class="search-item" data-hit-idx="${i}">
          <div class="search-item-cat">${esc(h.cat)}</div>
          <div class="search-item-title">${esc(h.title)}</div>
          <div class="search-item-meta">${esc(h.meta)}</div>
        </div>`
      )
      .join("");
    box.style.display = "block";

    box.querySelectorAll(".search-item[data-hit-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = Number(el.dataset.hitIdx);
        box.style.display = "none";
        $("global-search-input").value = "";
        if (hits[idx]) hits[idx].action();
      });
    });
  }

  // Модальное окно судна
  function initVesselModal() {
    const presets = (window.DANUBE_SKIPPER && window.DANUBE_SKIPPER.presets) || [];
    $("vm-preset").innerHTML =
      '<option value="custom">— Свои параметры —</option>' +
      presets.map((p) => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join("");

    $("vm-preset").addEventListener("change", () => {
      const pr = presets.find((p) => p.id === $("vm-preset").value);
      if (!pr) return;
      $("vm-name").value = pr.label;
      $("vm-length").value = pr.lengthM;
      $("vm-beam").value = pr.beamM;
      $("vm-draft").value = pr.draftM;
      $("vm-airdraft").value = pr.airDraftM;
      $("vm-speed-down").value = pr.speedDownKmh;
      $("vm-speed-up").value = pr.speedUpKmh;
      $("vm-fuel-down").value = pr.fuelDownLph;
      $("vm-fuel-up").value = pr.fuelUpLph;
    });
  }

  function openVesselModal() {
    const v = state.vessel;
    $("vm-preset").value = v.presetId || "custom";
    $("vm-name").value = v.name;
    $("vm-eni").value = v.eni || "";
    $("vm-length").value = v.lengthM;
    $("vm-beam").value = v.beamM;
    $("vm-draft").value = v.draftM;
    $("vm-airdraft").value = v.airDraftM;
    $("vm-airmargin").value = v.airMarginM;
    $("vm-speed-down").value = v.speedDownKmh;
    $("vm-speed-up").value = v.speedUpKmh;
    $("vm-fuel-down").value = v.fuelDownLph;
    $("vm-fuel-up").value = v.fuelUpLph;
    $("vm-fuel-stock").value = v.fuelStockL;
    $("vessel-modal").classList.add("open");
  }

  function saveVesselModal() {
    state.vessel = {
      presetId: $("vm-preset").value,
      name: $("vm-name").value.trim() || "Судно на Дунае",
      eni: $("vm-eni").value.trim(),
      lengthM: Math.max(4, Number($("vm-length").value) || 105),
      beamM: Math.max(2, Number($("vm-beam").value) || 11.4),
      draftM: Math.max(0.3, Number($("vm-draft").value) || 2.5),
      airDraftM: Math.max(1, Number($("vm-airdraft").value) || 5.8),
      airMarginM: Math.max(0.1, Number($("vm-airmargin").value) || 0.3),
      speedDownKmh: Math.max(3, Number($("vm-speed-down").value) || 16),
      speedUpKmh: Math.max(2, Number($("vm-speed-up").value) || 11),
      fuelDownLph: Math.max(2, Number($("vm-fuel-down").value) || 120),
      fuelUpLph: Math.max(2, Number($("vm-fuel-up").value) || 185),
      fuelStockL: Math.max(0, Number($("vm-fuel-stock").value) || 20000)
    };
    $("sq-draft").value = state.vessel.draftM;
    $("vessel-modal").classList.remove("open");
    renderHomeStatsAndVessel();
    syncRouteDirectionalSpeed();
    calculateRoute();
    renderLocksAndBridges();
    calcSquatAndConverter();
    persistState();
  }

  // Экспорт отчётов в PDF (План перехода / Акт сдачи МО)
  async function exportReportPdf(htmlContent, filename) {
    if (desktop && desktop.isElectron) {
      await desktop.exportPdf({ html: htmlContent, defaultName: filename });
    } else {
      const w = window.open("", "_blank");
      if (w) {
        w.document.write(htmlContent);
        w.document.close();
        w.focus();
        w.print();
      }
    }
  }

  // Привязка всех событий
  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.querySelectorAll("[data-goto-view]").forEach((el) => {
      el.addEventListener("click", () => switchView(el.dataset.gotoView));
    });

    document.querySelectorAll(".subtabs").forEach((bar) => {
      const grp = bar.dataset.subtabGroup;
      bar.querySelectorAll(".subtab-btn").forEach((btn) => {
        btn.addEventListener("click", () => activateSubtab(grp, btn.dataset.subtab));
      });
    });

    $("btn-toggle-theme").addEventListener("click", () => {
      state.theme = state.theme === "night" ? "day" : "night";
      applyTheme();
      persistState();
    });

    $("btn-open-vessel-modal").addEventListener("click", openVesselModal);
    $("btn-vessel-settings").addEventListener("click", openVesselModal);
    $("btn-home-edit-vessel").addEventListener("click", openVesselModal);
    $("btn-close-vessel-modal").addEventListener("click", () => $("vessel-modal").classList.remove("open"));
    $("btn-save-vessel").addEventListener("click", saveVesselModal);

    // Герой-панорама
    $("btn-hero-prev").addEventListener("click", () => {
      state.heroIndex--;
      renderHero();
      persistState();
    });
    $("btn-hero-next").addEventListener("click", () => {
      state.heroIndex++;
      renderHero();
      persistState();
    });
    $("btn-hero-add-photos").addEventListener("click", () => switchView("gallery"));

    // Маршрут
    $("route-from").addEventListener("change", () => {
      syncRouteDirectionalSpeed();
      calculateRoute();
    });
    $("route-to").addEventListener("change", () => {
      syncRouteDirectionalSpeed();
      calculateRoute();
    });
    ["route-speed", "route-lock-min", "route-water-offset"].forEach((id) => {
      $(id).addEventListener("input", calculateRoute);
    });
    $("btn-route-swap").addEventListener("click", () => {
      const f = $("route-from").value;
      $("route-from").value = $("route-to").value;
      $("route-to").value = f;
      syncRouteDirectionalSpeed();
      calculateRoute();
    });
    $("btn-route-export-pdf").addEventListener("click", () => {
      exportReportPdf(lastPassageHtml, "Passage-Plan-Danube.pdf");
    });

    // Шлюзы и мосты
    $("lb-water-offset").addEventListener("input", renderLocksAndBridges);
    $("lb-filter").addEventListener("change", renderLocksAndBridges);

    // Squat & Конвертер
    ["sq-draft", "sq-depth", "sq-speed", "sq-cb", "sq-channel", "conv-kmh", "conv-mm", "conv-liters"].forEach((id) => {
      $(id).addEventListener("input", calcSquatAndConverter);
      $(id).addEventListener("change", calcSquatAndConverter);
    });

    // Чек-листы мостика
    $("bridge-checklists-box").addEventListener("change", (e) => {
      const key = e.target && e.target.dataset && e.target.dataset.checkKey;
      if (!key) return;
      state.bridgeChecks[key] = e.target.checked;
      renderBridgeChecklists();
      persistState();
    });
    $("btn-reset-bridge-checks").addEventListener("click", () => {
      state.bridgeChecks = {};
      renderBridgeChecklists();
      persistState();
    });

    // Механик
    $("engine-filter-input").addEventListener("input", renderEnginesList);
    ["bk-vol", "bk-rho15", "bk-temp", "bk-billed-tons", "sfoc-kw", "sfoc-g", "sfoc-stock"].forEach((id) => {
      $(id).addEventListener("input", calcEngineerBunkerAndSfoc);
    });
    $("engine-hours-tracker").addEventListener("change", (e) => {
      const idx = e.target && e.target.dataset && e.target.dataset.engIdx;
      if (idx === undefined) return;
      state.engineUnits[Number(idx)].currentH = Number(e.target.value) || 0;
      renderEngineHoursTracker();
      persistState();
    });
    $("engine-hours-tracker").addEventListener("click", (e) => {
      const idx = e.target && e.target.dataset && e.target.dataset.engServiced;
      if (idx === undefined) return;
      const u = state.engineUnits[Number(idx)];
      u.lastServiceH = u.currentH;
      renderEngineHoursTracker();
      persistState();
    });
    $("btn-export-engine-handover").addEventListener("click", () => {
      const html = `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Акт приёма-передачи МО</title>
        <style>body{font-family:Segoe UI,Arial,sans-serif;padding:24px}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{border:1px solid #999;padding:7px;text-align:left;font-size:13px}th{background:#eee}</style></head>
        <body><h2>АКТ СДАЧИ ВАХТЫ / СОСТОЯНИЯ МАШИННОГО ОТДЕЛЕНИЯ</h2>
        <p><strong>Судно:</strong> ${esc(state.vessel.name)} (${esc(state.vessel.eni)}) · <strong>Остаток ДТ:</strong> ${state.vessel.fuelStockL} л · <strong>Дата:</strong> ${new Date().toLocaleDateString("ru-RU")}</p>
        <table><thead><tr><th>Агрегат</th><th>Текущие моточасы</th><th>Последнее ТО</th><th>Интервал ТО</th><th>Замечания</th></tr></thead>
        <tbody>${state.engineUnits
          .map((u) => `<tr><td>${esc(u.name)}</td><td>${u.currentH} ч</td><td>${u.lastServiceH} ч</td><td>${u.intervalH} ч</td><td>${esc(u.note)}</td></tr>`)
          .join("")}</tbody></table>
        <p style="margin-top:32px;">Сдал механик: ______________________ &nbsp;&nbsp;&nbsp; Принял механик: ______________________</p>
        </body></html>`;
      exportReportPdf(html, "Engine-Room-Handover-Danube.pdf");
    });

    // Порты, Атлас и Предприятия
    ["ports-country-filter", "ports-service-filter"].forEach((id) => $(id).addEventListener("change", renderMajorPorts));
    $("ports-search-input").addEventListener("input", renderMajorPorts);
    $("atlas-kind-filter").addEventListener("change", renderAtlasUniversalTable);
    $("atlas-search-input").addEventListener("input", renderAtlasUniversalTable);
    $("ent-type-filter").addEventListener("change", renderEnterprises);

    // Библиотека, Учебники, Экзамен, Словарь
    $("pdf-role-filter").addEventListener("change", renderPdfLibrary);
    $("btn-import-personal-doc").addEventListener("click", async () => {
      if (desktop && desktop.importPersonalDocs) {
        const res = await desktop.importPersonalDocs();
        if (res && res.ok) {
          await refreshPersonalDocs();
          renderPdfLibrary();
        }
      }
    });
    $("textbook-role-filter").addEventListener("change", renderTextbooks);
    $("exam-role-filter").addEventListener("change", renderExam);
    $("btn-reset-exam").addEventListener("click", () => {
      state.examAnswers = {};
      renderExam();
      persistState();
    });
    $("exam-questions-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exam-q]");
      if (!btn) return;
      state.examAnswers[Number(btn.dataset.examQ)] = Number(btn.dataset.examOpt);
      renderExam();
      persistState();
    });
    $("dict-cat-filter").addEventListener("change", renderDictionary);
    $("dict-search-input").addEventListener("input", renderDictionary);

    // Инфо-каналы и Сертификаты
    $("channels-search-input").addEventListener("input", renderChannelsAndCareer);
    $("btn-add-cert").addEventListener("click", () => {
      const title = $("cert-title").value.trim();
      if (!title) return;
      state.certs.push({
        id: "cert-" + Date.now(),
        title,
        number: $("cert-number").value.trim(),
        expiry: $("cert-expiry").value
      });
      $("cert-title").value = "";
      $("cert-number").value = "";
      renderCertsTracker();
      persistState();
    });
    $("certs-list-box").addEventListener("click", (e) => {
      const idx = e.target && e.target.dataset && e.target.dataset.delCert;
      if (idx === undefined) return;
      state.certs.splice(Number(idx), 1);
      renderCertsTracker();
      persistState();
    });

    // Пользовательская фотогалерея Дуная
    $("btn-import-user-photos").addEventListener("click", async () => {
      if (desktop && desktop.importUserPhotos) {
        const res = await desktop.importUserPhotos();
        if (res && res.ok) {
          await refreshDiskPhotos();
          state.heroIndex = 0;
          renderHero();
          renderPhotoGallery();
          persistState();
        }
      } else {
        $("browser-photo-fallback").click();
      }
    });
    $("browser-photo-fallback").addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      files.forEach((f) => {
        const reader = new FileReader();
        reader.onload = () => {
          state.browserPhotos.push({
            id: "bp-" + Date.now() + Math.random(),
            title: f.name.replace(/\.[^.]+$/, ""),
            dataUrl: reader.result
          });
          state.heroIndex = 0;
          renderHero();
          renderPhotoGallery();
          persistState();
        };
        reader.readAsDataURL(f);
      });
    });
    $("btn-open-photos-dir").addEventListener("click", () => {
      if (desktop && desktop.openPhotosFolder) {
        desktop.openPhotosFolder();
      }
    });

    // Глобальные делегированные клики для PDF, внешних ссылок и выбора фона
    document.body.addEventListener("click", (e) => {
      const pdfBtn = e.target.closest("[data-open-pdf]");
      if (pdfBtn) {
        openOfficialOrPersonalDoc(pdfBtn.dataset.openPdf, pdfBtn.dataset.pdfTitle, false);
        return;
      }
      const pdfExtBtn = e.target.closest("[data-open-pdf-ext]");
      if (pdfExtBtn) {
        openOfficialOrPersonalDoc(pdfExtBtn.dataset.openPdfExt, pdfExtBtn.dataset.pdfTitle, true);
        return;
      }
      const extBtn = e.target.closest("[data-ext-url]");
      if (extBtn) {
        const url = extBtn.dataset.extUrl;
        if (desktop && desktop.openExternal) desktop.openExternal(url);
        else window.open(url, "_blank", "noopener");
        return;
      }
      const heroBtn = e.target.closest("[data-set-hero]");
      if (heroBtn) {
        state.heroIndex = Number(heroBtn.dataset.setHero) || 0;
        renderHero();
        switchView("home");
      }
    });

    // Глобальный поиск
    const sInput = $("global-search-input");
    sInput.addEventListener("input", () => runGlobalSearch(sInput.value));
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        sInput.focus();
        sInput.select();
      } else if (e.key === "Escape") {
        $("global-search-results").style.display = "none";
        $("vessel-modal").classList.remove("open");
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".global-search-wrap")) {
        $("global-search-results").style.display = "none";
      }
    });
  }

  async function boot() {
    await loadInitialState();
    applyTheme();
    initVesselModal();
    renderHero();
    renderHomeStatsAndVessel();
    initRouteSelectors();
    renderLocksAndBridges();
    $("sq-draft").value = state.vessel.draftM;
    calcSquatAndConverter();
    renderSignsVhfBorders();
    renderEnginesList();
    calcEngineerBunkerAndSfoc();
    renderTroubleshootingAndMaintenance();
    renderDeckhandModule();
    renderMajorPorts();
    renderAtlasUniversalTable();
    renderEnterprises();
    renderPdfLibrary();
    renderTextbooks();
    renderExam();
    renderDictionary();
    renderChannelsAndCareer();
    renderPhotoGallery();
    bindEvents();
    switchView(state.activeView || "home");
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
