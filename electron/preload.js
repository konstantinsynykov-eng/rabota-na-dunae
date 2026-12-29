const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("danubeDesktop", {
  isElectron: true,
  getInfo: () => ipcRenderer.invoke("desktop:info"),
  loadState: () => ipcRenderer.invoke("desktop:load-state"),
  saveState: (data) => ipcRenderer.invoke("desktop:save-state", data),
  openDoc: (payload) => ipcRenderer.invoke("desktop:open-doc", payload),
  revealDoc: (file) => ipcRenderer.invoke("desktop:reveal-doc", file),
  openExternal: (url) => ipcRenderer.invoke("desktop:open-external", url),
  listUserPhotos: () => ipcRenderer.invoke("desktop:list-user-photos"),
  importUserPhotos: () => ipcRenderer.invoke("desktop:import-user-photos"),
  openPhotosFolder: () => ipcRenderer.invoke("desktop:open-photos-folder"),
  listPersonalDocs: () => ipcRenderer.invoke("desktop:list-personal-docs"),
  importPersonalDocs: () => ipcRenderer.invoke("desktop:import-personal-docs"),
  exportPdf: (payload) => ipcRenderer.invoke("desktop:export-pdf", payload),
  fetchRemote: (url) => ipcRenderer.invoke("desktop:fetch-remote", url)
});
