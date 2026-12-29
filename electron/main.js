const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require("electron");
const path = require("path");
const fs = require("fs");
const https = require("https");
const http = require("http");
const { pathToFileURL } = require("url");

const APP_TITLE = "Работа на Дунае — Справочник и библиотека экипажа";

function getExeDir() {
  return app.isPackaged ? path.dirname(app.getPath("exe")) : path.resolve(__dirname, "..");
}

function isPortableMode() {
  const exeDir = getExeDir();
  if (fs.existsSync(path.join(exeDir, "portable.flag"))) {
    try {
      fs.accessSync(exeDir, fs.constants.W_OK);
      return true;
    } catch (_) {
      return false;
    }
  }
  return false;
}

function getAppRootDir() {
  return path.resolve(__dirname, "..");
}

function getStorageRoot() {
  if (isPortableMode()) {
    return path.join(getExeDir(), "user-data");
  }
  return path.join(app.getPath("userData"), "user-data");
}

function getWritablePhotosDir() {
  if (isPortableMode()) {
    return path.join(getExeDir(), "photos", "danube");
  }
  return path.join(app.getPath("userData"), "photos", "danube");
}

function getBundledPhotosDir() {
  return path.join(getExeDir(), "photos", "danube");
}

function ensureDirs() {
  for (const dir of [
    getStorageRoot(),
    path.join(getStorageRoot(), "my-docs"),
    path.join(getStorageRoot(), "http-cache"),
    getWritablePhotosDir()
  ]) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Configure Chromium cache in portable dir when running in portable mode
if (isPortableMode()) {
  const portableSysData = path.join(getExeDir(), "user-data", "chromium-profile");
  fs.mkdirSync(portableSysData, { recursive: true });
  app.setPath("userData", portableSysData);
}

let mainWindow = null;

function createMainWindow() {
  ensureDirs();

  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1024,
    minHeight: 680,
    title: APP_TITLE,
    backgroundColor: "#0e1724",
    icon: path.join(getAppRootDir(), "app", "assets", "icon.ico"),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      plugins: true
    }
  });

  Menu.setApplicationMenu(null);
  mainWindow.loadFile(path.join(getAppRootDir(), "app", "index.html"));

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "allow" };
  });
}

function resolveDocPath(relOrAbs) {
  if (!relOrAbs) return null;
  if (path.isAbsolute(relOrAbs) && fs.existsSync(relOrAbs)) {
    return relOrAbs;
  }
  const candidate1 = path.join(getAppRootDir(), "app", relOrAbs);
  if (fs.existsSync(candidate1)) return candidate1;
  const candidate2 = path.join(getStorageRoot(), "my-docs", path.basename(relOrAbs));
  if (fs.existsSync(candidate2)) return candidate2;
  return null;
}

function openBuiltInPdfWindow(fullPath, docTitle) {
  const pdfWin = new BrowserWindow({
    width: 1180,
    height: 860,
    title: `${docTitle || path.basename(fullPath)} — Работа на Дунае`,
    backgroundColor: "#1a2230",
    icon: path.join(getAppRootDir(), "app", "assets", "icon.ico"),
    autoHideMenuBar: true,
    webPreferences: {
      plugins: true,
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  pdfWin.loadURL(pathToFileURL(fullPath).toString());
}

ipcMain.handle("desktop:info", () => {
  ensureDirs();
  return {
    isDesktop: true,
    isPortable: isPortableMode(),
    version: app.getVersion(),
    exeDir: getExeDir(),
    storageDir: getStorageRoot(),
    photosDir: getWritablePhotosDir(),
    platform: process.platform
  };
});

ipcMain.handle("desktop:load-state", () => {
  try {
    ensureDirs();
    const stateFile = path.join(getStorageRoot(), "crew-state.json");
    if (!fs.existsSync(stateFile)) return null;
    return JSON.parse(fs.readFileSync(stateFile, "utf8"));
  } catch (err) {
    return null;
  }
});

ipcMain.handle("desktop:save-state", (_event, data) => {
  try {
    ensureDirs();
    const stateFile = path.join(getStorageRoot(), "crew-state.json");
    const tmpFile = `${stateFile}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf8");
    fs.renameSync(tmpFile, stateFile);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
});

ipcMain.handle("desktop:open-doc", async (_event, payload) => {
  const { file, title, external } = payload || {};
  const fullPath = resolveDocPath(file);
  if (!fullPath) {
    return { ok: false, error: "Файл документа не найден: " + file };
  }
  if (external) {
    const errMsg = await shell.openPath(fullPath);
    if (errMsg) {
      openBuiltInPdfWindow(fullPath, title);
    }
    return { ok: true, path: fullPath };
  }
  openBuiltInPdfWindow(fullPath, title);
  return { ok: true, path: fullPath };
});

ipcMain.handle("desktop:reveal-doc", (_event, file) => {
  const fullPath = resolveDocPath(file);
  if (!fullPath) return { ok: false };
  shell.showItemInFolder(fullPath);
  return { ok: true, path: fullPath };
});

ipcMain.handle("desktop:open-external", async (_event, url) => {
  if (typeof url === "string" && /^https?:\/\//i.test(url)) {
    await shell.openExternal(url);
    return { ok: true };
  }
  return { ok: false };
});

function scanPhotosInDir(dir, sourceLabel) {
  if (!fs.existsSync(dir)) return [];
  const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".bmp"]);
  const items = [];
  for (const fname of fs.readdirSync(dir).sort()) {
    const ext = path.extname(fname).toLowerCase();
    if (!exts.has(ext)) continue;
    const full = path.join(dir, fname);
    const stat = fs.statSync(full);
    if (!stat.isFile()) continue;
    const cleanTitle = path.basename(fname, ext).replace(/[_-]+/g, " ").trim();
    items.push({
      id: `user-photo-${fname}`,
      filename: fname,
      title: cleanTitle || "Дунайский пейзаж",
      url: pathToFileURL(full).toString(),
      path: full,
      author: "Пользовательская коллекция",
      source: sourceLabel,
      sizeKb: Math.round(stat.size / 1024)
    });
  }
  return items;
}

ipcMain.handle("desktop:list-user-photos", () => {
  ensureDirs();
  const writable = getWritablePhotosDir();
  const bundled = getBundledPhotosDir();
  const seen = new Set();
  const out = [];
  for (const p of [
    ...scanPhotosInDir(writable, "Мои фотографии Дуная"),
    ...(path.resolve(bundled) !== path.resolve(writable)
      ? scanPhotosInDir(bundled, "Папка photos/danube")
      : [])
  ]) {
    if (!seen.has(p.filename)) {
      seen.add(p.filename);
      out.push(p);
    }
  }
  return { ok: true, folder: writable, photos: out };
});

ipcMain.handle("desktop:import-user-photos", async () => {
  ensureDirs();
  const res = await dialog.showOpenDialog(mainWindow, {
    title: "Добавить фотографии Дуная",
    buttonLabel: "Добавить в галерею",
    properties: ["openFile", "multiSelections"],
    filters: [
      { name: "Изображения Дуная", extensions: ["jpg", "jpeg", "png", "webp", "bmp"] }
    ]
  });
  if (res.canceled || !res.filePaths.length) {
    return { ok: false, canceled: true };
  }
  const destDir = getWritablePhotosDir();
  let added = 0;
  for (const src of res.filePaths) {
    const base = path.basename(src);
    const dest = path.join(destDir, base);
    fs.copyFileSync(src, dest);
    added++;
  }
  return { ok: true, added, folder: destDir };
});

ipcMain.handle("desktop:open-photos-folder", async () => {
  ensureDirs();
  const folder = getWritablePhotosDir();
  await shell.openPath(folder);
  return { ok: true, folder };
});

ipcMain.handle("desktop:list-personal-docs", () => {
  ensureDirs();
  const dir = path.join(getStorageRoot(), "my-docs");
  const allowed = new Set([".pdf", ".txt", ".md", ".doc", ".docx", ".xls", ".xlsx"]);
  const list = [];
  for (const fname of fs.readdirSync(dir).sort()) {
    const ext = path.extname(fname).toLowerCase();
    if (!allowed.has(ext)) continue;
    const full = path.join(dir, fname);
    const st = fs.statSync(full);
    if (!st.isFile()) continue;
    list.push({
      id: `my-doc-${fname}`,
      filename: fname,
      title: path.basename(fname, ext).replace(/[_-]+/g, " "),
      path: full,
      ext: ext.replace(".", "").toUpperCase(),
      sizeMb: (st.size / (1024 * 1024)).toFixed(2)
    });
  }
  return { ok: true, folder: dir, docs: list };
});

ipcMain.handle("desktop:import-personal-docs", async () => {
  ensureDirs();
  const res = await dialog.showOpenDialog(mainWindow, {
    title: "Добавить свои судовые документы, инструкции или учебники",
    buttonLabel: "Импортировать в библиотеку",
    properties: ["openFile", "multiSelections"],
    filters: [
      { name: "Документы (PDF, Word, Excel, TXT)", extensions: ["pdf", "doc", "docx", "xls", "xlsx", "txt"] }
    ]
  });
  if (res.canceled || !res.filePaths.length) return { ok: false, canceled: true };
  const dir = path.join(getStorageRoot(), "my-docs");
  let added = 0;
  for (const src of res.filePaths) {
    fs.copyFileSync(src, path.join(dir, path.basename(src)));
    added++;
  }
  return { ok: true, added, folder: dir };
});

ipcMain.handle("desktop:export-pdf", async (_event, payload) => {
  const { html, defaultName } = payload || {};
  if (!html) return { ok: false, error: "Пустой документ" };
  const saveRes = await dialog.showSaveDialog(mainWindow, {
    title: "Сохранить документ в PDF",
    defaultPath: defaultName || "Rabota-na-Dunae-Report.pdf",
    filters: [{ name: "PDF Документ", extensions: ["pdf"] }]
  });
  if (saveRes.canceled || !saveRes.filePath) {
    return { ok: false, canceled: true };
  }
  const printWin = new BrowserWindow({
    show: false,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  try {
    await printWin.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(html));
    const pdfBuf = await printWin.webContents.printToPDF({
      printBackground: true,
      pageSize: "A4",
      margins: { top: 0.45, bottom: 0.45, left: 0.45, right: 0.45 }
    });
    fs.writeFileSync(saveRes.filePath, pdfBuf);
    shell.showItemInFolder(saveRes.filePath);
    return { ok: true, filePath: saveRes.filePath };
  } catch (err) {
    return { ok: false, error: String(err) };
  } finally {
    printWin.destroy();
  }
});

function httpGetText(targetUrl, redirects = 3) {
  return new Promise((resolve, reject) => {
    const client = targetUrl.startsWith("https") ? https : http;
    const req = client.get(
      targetUrl,
      {
        headers: {
          "User-Agent": "RabotaNaDunae/1.0 (Windows; Danube Crew Workstation)",
          Accept: "text/html,application/json,application/xml,*/*"
        },
        timeout: 12000
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
          const next = new URL(res.headers.location, targetUrl).toString();
          res.resume();
          resolve(httpGetText(next, redirects - 1));
          return;
        }
        if (res.statusCode < 200 || res.statusCode >= 300) {
          res.resume();
          reject(new Error(`HTTP ${res.statusCode}`));
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
      }
    );
    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy(new Error("Timeout"));
    });
  });
}

ipcMain.handle("desktop:fetch-remote", async (_event, targetUrl) => {
  if (typeof targetUrl !== "string" || !/^https?:\/\//i.test(targetUrl)) {
    return { ok: false, error: "Некорректный URL" };
  }
  ensureDirs();
  const safeKey = Buffer.from(targetUrl).toString("base64url").slice(0, 80);
  const cacheFile = path.join(getStorageRoot(), "http-cache", `${safeKey}.json`);
  try {
    const text = await httpGetText(targetUrl);
    const entry = { url: targetUrl, fetchedAt: new Date().toISOString(), text };
    fs.writeFileSync(cacheFile, JSON.stringify(entry), "utf8");
    return { ok: true, cached: false, fetchedAt: entry.fetchedAt, text };
  } catch (err) {
    if (fs.existsSync(cacheFile)) {
      const cached = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
      return { ok: true, cached: true, fetchedAt: cached.fetchedAt, text: cached.text };
    }
    return { ok: false, error: String(err) };
  }
});

app.whenReady().then(() => {
  createMainWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
