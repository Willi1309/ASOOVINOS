import { ipcRenderer, contextBridge } from 'electron'

// Ensure initial hash is set for React Router in packaged Electron app
if (!window.location.hash || window.location.hash === '#') {
    window.location.hash = '#/';
}

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('ipcRenderer', {
    on(...args) {
        const [channel, listener] = args
        return ipcRenderer.on(channel, (event, ...args) => listener(event, ...args))
    },
    off(...args) {
        const [channel, ...omit] = args
        return ipcRenderer.off(channel, ...omit)
    },
    send(...args) {
        const [channel, ...omit] = args
        return ipcRenderer.send(channel, ...omit)
    },
    invoke(...args) {
        const [channel, ...omit] = args
        return ipcRenderer.invoke(channel, ...omit)
    },
})

contextBridge.exposeInMainWorld('api', {
    get: (sql, params) => ipcRenderer.invoke('db:get', sql, params),
    run: (sql, params) => ipcRenderer.invoke('db:run', sql, params),
    registrarRaza: (data) => ipcRenderer.invoke('registrar-raza', data),
    registrarJuez: (data) => ipcRenderer.invoke('registrar-juez', data),
    registrarMiembro: (data) => ipcRenderer.invoke('registrar-miembro', data),
    registrarAnimal: (data) => ipcRenderer.invoke('registrar-animal', data),
    registrarInscripcionCaprino: (data) => ipcRenderer.invoke('registrar-inscripcion-caprino', data),
    registrarAnimalDescalificado: (data) => ipcRenderer.invoke('registrar-animal-descalificado', data),
    deleteAnimal: (numero_inscripcion) => ipcRenderer.invoke('delete-animal', numero_inscripcion),
    generarPdf: (lista, descalificados) => ipcRenderer.invoke('generar-pdf', lista, descalificados),
    getAnimalesJuzgamientoCategoria: (categoria, especie) => ipcRenderer.invoke('get-animales-juzgamiento-categoria', categoria, especie),
    getAnimalesCampeonato: (campeonato, numeros_inscripcion, especie) => ipcRenderer.invoke('get-animales-campeonato', campeonato, numeros_inscripcion, especie),
    getAnimalesRaza: (numeros_inscripcion, especie) => ipcRenderer.invoke('get-animales-raza', numeros_inscripcion, especie),
    getAnimalesSupremos: (numeros_inscripcion) => ipcRenderer.invoke('get-animales-supremos', numeros_inscripcion),
    getMiembroGanador: (nombre, especie) => ipcRenderer.invoke('get-miembro-ganador', nombre, especie),
    getJueces: ()=> ipcRenderer.invoke('get-jueces'),
    getCriadores: () => ipcRenderer.invoke('get-criadores'),
    getExpositores: () => ipcRenderer.invoke('get-expositores'),
    getCategorias: () => ipcRenderer.invoke('get-categorias'),
    getRazas: () => ipcRenderer.invoke('get-razas'),
    getCaprinos: () => ipcRenderer.invoke('get-caprinos'),
    getOvinos: () => ipcRenderer.invoke('get-ovinos'),
    getAnimales: () => ipcRenderer.invoke('get-animales'),
    getDescalificados: () => ipcRenderer.invoke('get-descalificados'),
});