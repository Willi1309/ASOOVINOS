"use strict";
const electron = require("electron");
if (!window.location.hash || window.location.hash === "#") {
  window.location.hash = "#/";
}
electron.contextBridge.exposeInMainWorld("ipcRenderer", {
  on(...args) {
    const [channel, listener] = args;
    return electron.ipcRenderer.on(channel, (event, ...args2) => listener(event, ...args2));
  },
  off(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.off(channel, ...omit);
  },
  send(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.send(channel, ...omit);
  },
  invoke(...args) {
    const [channel, ...omit] = args;
    return electron.ipcRenderer.invoke(channel, ...omit);
  }
});
electron.contextBridge.exposeInMainWorld("api", {
  get: (sql, params) => electron.ipcRenderer.invoke("db:get", sql, params),
  run: (sql, params) => electron.ipcRenderer.invoke("db:run", sql, params),
  registrarRaza: (data) => electron.ipcRenderer.invoke("registrar-raza", data),
  registrarJuez: (data) => electron.ipcRenderer.invoke("registrar-juez", data),
  registrarMiembro: (data) => electron.ipcRenderer.invoke("registrar-miembro", data),
  registrarAnimal: (data) => electron.ipcRenderer.invoke("registrar-animal", data),
  registrarInscripcionCaprino: (data) => electron.ipcRenderer.invoke("registrar-inscripcion-caprino", data),
  registrarAnimalDescalificado: (data) => electron.ipcRenderer.invoke("registrar-animal-descalificado", data),
  deleteAnimal: (numero_inscripcion) => electron.ipcRenderer.invoke("delete-animal", numero_inscripcion),
  generarPdf: (lista, descalificados) => electron.ipcRenderer.invoke("generar-pdf", lista, descalificados),
  getAnimalesJuzgamientoCategoria: (categoria, especie) => electron.ipcRenderer.invoke("get-animales-juzgamiento-categoria", categoria, especie),
  getAnimalesCampeonato: (campeonato, numeros_inscripcion, especie) => electron.ipcRenderer.invoke("get-animales-campeonato", campeonato, numeros_inscripcion, especie),
  getAnimalesRaza: (numeros_inscripcion, especie) => electron.ipcRenderer.invoke("get-animales-raza", numeros_inscripcion, especie),
  getAnimalesSupremos: (numeros_inscripcion) => electron.ipcRenderer.invoke("get-animales-supremos", numeros_inscripcion),
  getMiembroGanador: (nombre, especie) => electron.ipcRenderer.invoke("get-miembro-ganador", nombre, especie),
  getJueces: () => electron.ipcRenderer.invoke("get-jueces"),
  getCriadores: () => electron.ipcRenderer.invoke("get-criadores"),
  getExpositores: () => electron.ipcRenderer.invoke("get-expositores"),
  getCategorias: () => electron.ipcRenderer.invoke("get-categorias"),
  getRazas: () => electron.ipcRenderer.invoke("get-razas"),
  getCaprinos: () => electron.ipcRenderer.invoke("get-caprinos"),
  getOvinos: () => electron.ipcRenderer.invoke("get-ovinos"),
  getAnimales: () => electron.ipcRenderer.invoke("get-animales"),
  getDescalificados: () => electron.ipcRenderer.invoke("get-descalificados")
});
