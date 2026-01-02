import { createContext, useContext, useEffect, useState, useRef, useMemo, useCallback } from "react";

export const GlobalContext = createContext(null);

export function ContextProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const [jueces, setJueces] = useState([])
    const [juezSeleccionado, setJuezSeleccionado] = useState([])
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('')
    const [categoriaSeleccionadaProcesos, setCategoriaSeleccionadaProcesos] = useState('')
    const [campeonatoSeleccionado, setCampeonatoSeleccionado] = useState('')
    const [campeonatoSeleccionadoProcesos, setCampeonatoSeleccionadoProcesos] = useState('')
    const STORAGE_KEY_CATEGORIA = 'asoovinos_votaciones_categoria'
    const STORAGE_KEY_CAMPEONATO = 'asoovinos_votaciones_campeonato'
    const STORAGE_KEY_RAZA = 'asoovinos_votaciones_raza'
    const STORAGE_KEY_SUPREMO = 'asoovinos_votaciones_supremo'
    const STORAGE_KEY_EXPOSITORES = 'asoovinos_votaciones_expositores'
    const STORAGE_KEY_CRIADORES = 'asoovinos_votaciones_criadores'
    
    const [checked, setChecked] = useState(false)

    const handleSwitch = (nextChecked) =>{
        setTheme((theme)=> (theme === 'light' ? 'dark' : 'light'))
        setChecked(nextChecked)
    }

    const juzgamiento_categorias = {
        'Caprinos': {
            '6 a 9 meses': {},
            '9 a 12 meses' : {},
            '12 a  18 meses' : {},
            '18 a 24 meses': {},
            '24 a 36 meses': {},
            'Mayor de 36 meses' : {}
        },
        'Ovinos': {
            '6 a 9 meses': {},
            '9 a 12 meses' : {},
            '12 a  18 meses' : {},
            '18 a 24 meses': {},
            '24 a 36 meses': {},
            'Mayor de 36 meses' : {}
        }
    }

    const [expositores, setExpositores] = useState(() => {
        try {
            const expositor = localStorage.getItem(STORAGE_KEY_EXPOSITORES)
            if (expositor) return JSON.parse(expositor)
            return {}
        } catch (error) {
            console.error('Error loading expositores from localStorage:', error)
            return {}
        }
    })
    const [criadores, setCriadores] = useState(() => {
        try {
            const criador = localStorage.getItem(STORAGE_KEY_CRIADORES)
            if (criador) return JSON.parse(criador)
            return {}
        } catch (error) {
            console.error('Error loading criadores from localStorage:', error)
            return {}
        }
    })

    const [votacionesCategoria, setVotacionesCategoria] = useState(()=>{
        try{
            const votaciones = localStorage.getItem(STORAGE_KEY_CATEGORIA)
            if(!votaciones) return juzgamiento_categorias
            const parsedVotaciones = JSON.parse(votaciones)
            return parsedVotaciones
        }catch(error){
            console.error('Fallo al obtener votacionesCategoria del localStorage: ', error)
            return juzgamiento_categorias
        }
    })

    const guardarVotacionProceso4 = (especie, categoria, puntuaciones) => {
        setExpositores(prev => {
            const newExpositores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const expositor = data.expositor
                const puntuacion = Number(data.puntuacion ?? 0)
                newExpositores[expositor] = (newExpositores[expositor] || 0) + puntuacion
            })
            return newExpositores
        })

        setCriadores(prev => {
            const newCriadores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const criador = data.criador
                const puntuacion = Number(data.puntuacion ?? 0)
                newCriadores[criador] = (newCriadores[criador] || 0) + puntuacion
            })
            return newCriadores
        })

        setVotacionesCategoria(prev => {
            const especieKey = especie === 'Caprino' ? 'Caprinos' : especie === 'Ovino' ? 'Ovinos' : especie
            const especiePrev = prev[especieKey] || {}
            const existing = especiePrev[categoria] || {}
            const merged = { ...existing }

            Object.entries(puntuaciones || {}).forEach(([animalId, data]) => {
                const prevPuntuacion = Number(existing[animalId]?.puntuacion ?? 0)
                const actualPuntuacion = Number(data.puntuacion ?? 0)
                merged[animalId] = {
                    puntuacion: prevPuntuacion + actualPuntuacion,
                    sexo: data.sexo
                }
            })

            return {
                ...prev,
                [especieKey]: {
                    ...especiePrev,
                    [categoria]: merged
                }
            }
        })
    }

    const filtrarCampeonatos = (animales, especie, cat1, cat2) => {
        if (!animales) return {}
        const grupo = animales[especie] || {}
        const obtenerGanadoresPorSexo = (categoria) => {
            const entries = Object.entries(grupo[categoria] || {})
            
            const machos = entries.filter(([_, data]) => data.sexo === 'Macho')
            const hembras = entries.filter(([_, data]) => data.sexo === 'Hembra')

            const filtrarMayor = (lista) => {
                if (lista.length === 0) return null
                return lista.reduce((prev, actual) => (prev[1].puntuacion >= actual[1].puntuacion ? prev : actual))
            }

            return { 
                Macho: filtrarMayor(machos), 
                Hembra: filtrarMayor(hembras) 
            }
        }

        const ganadoresCat1 = obtenerGanadoresPorSexo(cat1)
        const ganadoresCat2 = obtenerGanadoresPorSexo(cat2)

        const result = {};

        const agregarAlResultado = (ganador) => {
            if (ganador && ganador[0]) {
                const [id, data] = ganador
                result[id] = data
            }
        }

        agregarAlResultado(ganadoresCat1.Macho)
        agregarAlResultado(ganadoresCat1.Hembra)
        agregarAlResultado(ganadoresCat2.Macho)
        agregarAlResultado(ganadoresCat2.Hembra)

        return result
    }

    const juzgamiento_campeonato = useMemo(()=>{
        const campeonatoMenorCaprinos = JSON.stringify(filtrarCampeonatos(votacionesCategoria, 'Caprinos', '6 a 9 meses', '9 a 12 meses'))
        const campeonatoJovenCaprinos = JSON.stringify(filtrarCampeonatos(votacionesCategoria, 'Caprinos', '12 a  18 meses', '18 a 24 meses'))
        const campeonatoAdultoCaprinos = JSON.stringify(filtrarCampeonatos(votacionesCategoria, 'Caprinos', '24 a 36 meses', 'Mayor de 36 meses'))
    
        const campeonatoMenorOvinos = JSON.stringify(filtrarCampeonatos(votacionesCategoria, 'Ovinos', '6 a 9 meses', '9 a 12 meses'))
        const campeonatoJovenOvinos = JSON.stringify(filtrarCampeonatos(votacionesCategoria, 'Ovinos', '12 a  18 meses', '18 a 24 meses'))
        const campeonatoAdultoOvinos = JSON.stringify(filtrarCampeonatos(votacionesCategoria, 'Ovinos', '24 a 36 meses', 'Mayor de 36 meses'))

        return JSON.parse(`{
            "Caprinos": {
                "Campeonato Menor": ${campeonatoMenorCaprinos},
                "Campeonato Joven" : ${campeonatoJovenCaprinos},
                "Campeonato Adulto" : ${campeonatoAdultoCaprinos}
            },
            "Ovinos": {
                "Campeonato Menor": ${campeonatoMenorOvinos},
                "Campeonato Joven" : ${campeonatoJovenOvinos},
                "Campeonato Adulto" : ${campeonatoAdultoOvinos}
            }
        }`)
    }, [votacionesCategoria])



    const [votacionesCampeonato, setVotacionesCampeonato] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY_CAMPEONATO)
            if (stored) return JSON.parse(stored)
            return juzgamiento_campeonato
        } catch (error) {
            console.error('Error loading votacionesCampeonato', error)
            return juzgamiento_campeonato
        }
    })

    const guardarVotacionProceso5 = (especie, campeonato, puntuaciones) => {
        setExpositores(prev => {
            const newExpositores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const expositor = data.expositor
                const puntuacion = Number(data.puntuacion ?? 0)
                newExpositores[expositor] = (newExpositores[expositor] || 0) + puntuacion
            })
            return newExpositores
        })

        setCriadores(prev => {
            const newCriadores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const criador = data.criador
                const puntuacion = Number(data.puntuacion ?? 0)
                newCriadores[criador] = (newCriadores[criador] || 0) + puntuacion
            })
            return newCriadores
        })

        setVotacionesCampeonato(prev => {
            const especieKey = especie === 'Caprino' ? 'Caprinos' : especie === 'Ovino' ? 'Ovinos' : especie
            const especiePrev = prev[especieKey] || {}
            const existing = especiePrev[campeonato] || {}
            const merged = { ...existing }

            Object.entries(puntuaciones || {}).forEach(([animalId, data]) => {
                const prevPuntuacion = Number(existing[animalId]?.puntuacion ?? 0)
                const actualPuntuacion = Number(data.puntuacion ?? 0)
                merged[animalId] = {
                    puntuacion: prevPuntuacion + actualPuntuacion,
                    sexo: data.sexo
                }
            })

            return {
                ...prev,
                [especieKey]: {
                    ...especiePrev,
                    [campeonato]: merged
                }
            }
        })
    }

    const getIdsVotacionesCampeonato =() => {
        const ids = new Set()
        const collect = (obj) => {
            if(!obj || typeof obj !== 'object') return
            Object.entries(obj).forEach(([key, value]) => {
                if (value && typeof value === 'object' && 'puntuacion' in value) {
                    ids.add(key)
                } else if (value && typeof value === 'object' && !Array.isArray(value)) {
                    collect(value)
                }
            })
        }
        collect(votacionesCampeonato)
        return Array.from(ids)
    }

    const filtrarRazaCampeones = (animales, especie, cat1, cat2, cat3) =>{
        const grupo = animales[especie] || {}

        const obtenerGanadoresPorSexo = categoria => {
            const entries = Object.entries(grupo[categoria] || {})

            const machos = entries.filter(([_, data]) => data.sexo === 'Macho')
            const hembras = entries.filter(([_, data]) => data.sexo === 'Hembra')
            
            const filtrarMayor = (lista) => {
                if (lista.length === 0) return null
                return lista.reduce((prev, actual) => 
                    (prev[1].puntuacion >= actual[1].puntuacion ? prev : actual)
                )
            }

            return { 
                Macho: filtrarMayor(machos), 
                Hembra: filtrarMayor(hembras) 
            }
        }
        const ganadoresCamp1 = obtenerGanadoresPorSexo(cat1)
        const ganadoresCamp2 = obtenerGanadoresPorSexo(cat2)
        const ganadoresCamp3 = obtenerGanadoresPorSexo(cat3)

        const result = {}

        const agregarAlResultado = (ganador) =>{
            if (ganador && ganador[0]) {
                const [id, data] = ganador
                result[id] = data
            }
        }

        agregarAlResultado(ganadoresCamp1.Macho)
        agregarAlResultado(ganadoresCamp1.Hembra)
        agregarAlResultado(ganadoresCamp2.Macho)
        agregarAlResultado(ganadoresCamp2.Hembra)
        agregarAlResultado(ganadoresCamp3.Macho)
        agregarAlResultado(ganadoresCamp3.Hembra)

        return result
    }

    const juzgamiento_raza = useMemo(()=>{
        const razaCampeonCaprinos = JSON.stringify(filtrarRazaCampeones(votacionesCampeonato, 'Caprinos', 'Campeonato Menor', 'Campeonato Joven', 'Campeonato Adulto'))
        const razaCampeonOvinos = JSON.stringify(filtrarRazaCampeones(votacionesCampeonato, 'Ovinos', 'Campeonato Menor', 'Campeonato Joven', 'Campeonato Adulto'))

        return JSON.parse(`{
            "Caprinos": ${razaCampeonCaprinos},
            "Ovinos": ${razaCampeonOvinos}
        }`)
    }, [votacionesCampeonato])

    const [votacionesRaza, setVotacionesRaza] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY_RAZA)
            if (stored) return JSON.parse(stored)
            return juzgamiento_raza
        } catch (error) {
            console.error('Error loading votacionesRaza', error)
            return juzgamiento_raza
        }
    })

    const guardarVotacionProceso6 = (especie, puntuaciones) => {
        setExpositores(prev => {
            const newExpositores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const expositor = data.expositor
                const puntuacion = Number(data.puntuacion ?? 0)
                newExpositores[expositor] = (newExpositores[expositor] || 0) + puntuacion
            })
            return newExpositores
        })

        setCriadores(prev => {
            const newCriadores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const criador = data.criador
                const puntuacion = Number(data.puntuacion ?? 0)
                newCriadores[criador] = (newCriadores[criador] || 0) + puntuacion
            })
            return newCriadores
        })

        setVotacionesRaza(prev => {
            const especieKey = especie === 'Caprino' ? 'Caprinos' : especie === 'Ovino' ? 'Ovinos' : especie
            const especiePrev = prev[especieKey] || {}
            const merged = { ...especiePrev }

            Object.entries(puntuaciones || {}).forEach(([animalId, data]) => {
                const prevPuntuacion = Number(merged[animalId]?.puntuacion ?? 0)
                const actualPuntuacion = Number(data.puntuacion ?? 0)
                merged[animalId] = {
                    puntuacion: prevPuntuacion + actualPuntuacion,
                    sexo: data.sexo
                }
            })

            const result = {
                ...prev,
                [especieKey]: merged
            }
            return result
        })
    }

    const getIdsVotacionesRaza = () => {
        const ids = new Set()
        const collect = (obj) => {
            if(!obj || typeof obj !== 'object') return
            Object.entries(obj).forEach(([key, value]) => {
                if (value && typeof value === 'object' && 'puntuacion' in value) {
                    ids.add(key)
                } else if (value && typeof value === 'object' && !Array.isArray(value)) {
                    collect(value)
                }
            })
        }
        collect(votacionesRaza)
        return Array.from(ids)
    }

    const filtrarSupremos = (animales, sexo) => {
    // animales aquí es 'votacionesRaza'
        const caprinos = Object.entries(animales['Caprinos'] || {})
        const ovinos = Object.entries(animales['Ovinos'] || {})
        
        const filtrarMayor = (lista) => {
            if (lista.length === 0) return null
            return lista.reduce((prev, actual) => (prev[1].puntuacion >= actual[1].puntuacion ? prev : actual)) 
        }

        const result = {}

        const procesarGanador = (ganador, especie) => {
            if (ganador && ganador[0]) {
                const [id, data] = ganador
                // Aquí 'data.puntuacion' ya es el acumulado de Cat + Camp, 
                // no hay que sumar nada más.
                result[id] = {
                    ...data,
                    especie: especie
                }
            }
        }

        procesarGanador(filtrarMayor(caprinos.filter(([_, d]) => d.sexo === sexo)), 'Caprino')
        procesarGanador(filtrarMayor(ovinos.filter(([_, d]) => d.sexo === sexo)), 'Ovino')
        return result
    }

    const juzgamiento_supremo = useMemo(()=>{
        const machosSupremos = JSON.stringify(filtrarSupremos(votacionesRaza, 'Macho'))
        const hembrasSupremas = JSON.stringify(filtrarSupremos(votacionesRaza, 'Hembra'))

        return JSON.parse(`{
            "Machos": ${machosSupremos},
            "Hembras": ${hembrasSupremas}
        }`)
    },[votacionesRaza])

    const [votacionesSupremo, setVotacionesSupremo] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY_SUPREMO)
            if (stored) return JSON.parse(stored)
            return juzgamiento_supremo
        } catch (error) {
            console.error('Error loading votacionesSupremo', error)
            return juzgamiento_supremo
        }
    })

    const guardarVotacionProceso7 = (puntuaciones) => {
        setExpositores(prev => {
            const newExpositores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const expositor = data.expositor
                const puntuacion = Number(data.puntuacion ?? 0)
                newExpositores[expositor] = (newExpositores[expositor] || 0) + puntuacion
            })
            return newExpositores
        })

        setCriadores(prev => {
            const newCriadores = { ...prev }
            Object.entries(puntuaciones).forEach(([_, data]) => {
                const criador = data.criador
                const puntuacion = Number(data.puntuacion ?? 0)
                newCriadores[criador] = (newCriadores[criador] || 0) + puntuacion
            })
            return newCriadores
        })

        setVotacionesSupremo(prev => {
            const animales = {
                Machos: {...prev.Machos},
                Hembras: {...prev.Hembras}
            }
            Object.entries(puntuaciones).forEach(([animalId, data]) => {
                const puntuacion = Number(data.puntuacion ?? 0)
                if(animales.Machos[animalId]){
                    animales.Machos[animalId] = {
                        ...animales.Machos[animalId],
                        puntuacion: animales.Machos[animalId].puntuacion + puntuacion,
                        sexo: animales.Machos[animalId].sexo
                    }
                } else if (animales.Hembras[animalId]) {
                    animales.Hembras[animalId] = {
                        ...animales.Hembras[animalId],
                        puntuacion: animales.Hembras[animalId].puntuacion + puntuacion,
                        sexo: animales.Hembras[animalId].sexo
                    };
                }
            })
            return animales
        })
    }

    const getIdsVotacionesSupremo = () =>{
        const ids = new Set()
        const collect = (obj) => {
            if(!obj || typeof obj !== 'object') return
            Object.entries(obj).forEach(([key, value]) => {
                if (value && typeof value === 'object' && 'puntuacion' in value) {
                    ids.add(key)
                } else if (value && typeof value === 'object' && !Array.isArray(value)) {
                    collect(value)
                }
            })
        }
        collect(votacionesSupremo)
        return Array.from(ids)
    }

    const filtrarGanadores = (animales, sexo) =>{
        const ganador = (Object.entries(animales[sexo]) || {})
        if (ganador.length === 0) return {}
        const ganadorMayor = ganador.reduce((prev, actual) => (prev[1].puntuacion >= actual[1].puntuacion ? prev : actual))
        return { ...ganadorMayor }
    }

    const machoGanador = JSON.stringify(filtrarGanadores(votacionesSupremo, 'Machos'))
    const hembraGanadora = JSON.stringify(filtrarGanadores(votacionesSupremo, 'Hembras'))

    const resultado_final = JSON.parse(`{
        "Machos": ${machoGanador},
        "Hembras": ${hembraGanadora}
    }`)

    const getGanadores = () =>{
        const ids = new Set()
        const collect = (obj) => {
            if(!obj || typeof obj !== 'object') return
            Object.entries(obj).forEach(([_, value]) => ids.add(value[0]))
        }
        collect(resultado_final)
        return Array.from(ids)
    }

    const getGanadorMiembro = (miembro) =>{
        const nombre = []
        const collect = (obj) => {
            if(!obj || typeof obj !== 'object') return
            const nombreMayor = Object.entries(obj).reduce((prev, actual) => actual[1] > prev[1] ? actual : prev)
            nombre.push(nombreMayor)
        }
        if(miembro === 'expositor'){
            collect(expositores)
        }else if(miembro === 'criador'){
            collect(criadores)
        }
        return nombre[0]
    }

    const getJueces = async () => {
        try{
            const result = await window.api.getJueces()
            if(result.success){
                setJueces(result.result)
            }
        }catch(error){
            console.error(error)
        }
    }

    const seleccionarJuez = (cedula) =>{
        jueces.filter((juez)=> {
            if(juez.cedula === cedula){
                setJuezSeleccionado(juez)
            }
        })
    }

    const seleccionarCategoria = (categoria) =>{
        setCategoriaSeleccionada(categoria)
    }

    const seleccionarCategoriaProcesos = (categoria) =>{
        setCategoriaSeleccionadaProcesos(categoria)
    }

    const seleccionarCampeonato = (campeonato) =>{
        setCampeonatoSeleccionado(campeonato)
    }

    const seleccionarCampeonatoProcesos = (campeonato) =>{
        setCampeonatoSeleccionadoProcesos(campeonato)
    }

    const values = {
        theme,
        setTheme,
        jueces,
        seleccionarJuez,
        juezSeleccionado,
        seleccionarCategoria,
        categoriaSeleccionada,
        seleccionarCategoriaProcesos,
        categoriaSeleccionadaProcesos,
        seleccionarCampeonato,
        campeonatoSeleccionado,
        seleccionarCampeonatoProcesos,
        campeonatoSeleccionadoProcesos,
        votacionesCategoria,
        votacionesCampeonato,
        votacionesRaza,
        votacionesSupremo,
        expositores,
        criadores,
        guardarVotacionProceso4,
        guardarVotacionProceso5,
        guardarVotacionProceso6,
        guardarVotacionProceso7,
        getIdsVotacionesCampeonato,
        getIdsVotacionesRaza,
        getIdsVotacionesSupremo,
        getGanadores,
        getGanadorMiembro,
        checked,
        handleSwitch
    };

    useEffect(()=>{
        try{
            localStorage.setItem(STORAGE_KEY_CATEGORIA, JSON.stringify(votacionesCategoria))
        }catch(error){
            console.error('Fallo al guardar votacionesCategoria en localStorage: ', error)
        }
    },[votacionesCategoria])

    useEffect(()=>{
        try{
            localStorage.setItem(STORAGE_KEY_CAMPEONATO, JSON.stringify(votacionesCampeonato))
        }catch(error){
            console.error('Fallo al guardar votacionesCampeonato en localStorage: ', error)
        }
    },[votacionesCampeonato])

    useEffect(()=>{
        try{
            localStorage.setItem(STORAGE_KEY_RAZA, JSON.stringify(votacionesRaza))
        }catch(error){
            console.error('Fallo al guardar votacionesRaza en localStorage: ', error)
        }
    },[votacionesRaza])

    useEffect(()=>{
        try{
            localStorage.setItem(STORAGE_KEY_SUPREMO, JSON.stringify(votacionesSupremo))
        }catch(error){
            console.error('Fallo al guardar votacionesSupremo en localStorage: ', error)
        }
    },[votacionesSupremo])

    useEffect(()=>{
        try{
            localStorage.setItem(STORAGE_KEY_EXPOSITORES, JSON.stringify(expositores))
        }catch(error){
            console.error('Fallo al guardar expositores en localStorage: ', error)
        }
    },[expositores])

    useEffect(()=>{
        try{
            localStorage.setItem(STORAGE_KEY_CRIADORES, JSON.stringify(criadores))
        }catch(error){
            console.error('Fallo al guardar criadores en localStorage: ', error)
        }
    },[criadores])

    useEffect(()=>{
        getJueces()
    }, [])

    useEffect(() => {
        setVotacionesCampeonato(prev => {
            const nuevo = { ...juzgamiento_campeonato };
            // Mantenemos los puntos acumulados si el animal ya existía en el estado anterior
            Object.keys(nuevo).forEach(especie => {
                Object.keys(nuevo[especie]).forEach(camp => {
                    Object.keys(nuevo[especie][camp]).forEach(id => {
                        if (prev[especie]?.[camp]?.[id]) {
                            nuevo[especie][camp][id].puntuacion = prev[especie][camp][id].puntuacion;
                        }
                    });
                });
            });
            return nuevo;
        });
    }, [juzgamiento_campeonato]);

    // Para Raza
    useEffect(() => {
        setVotacionesRaza(prev => {
            const nuevo = { ...juzgamiento_raza };
            Object.keys(nuevo).forEach(especie => {
                Object.keys(nuevo[especie]).forEach(id => {
                    if (prev[especie]?.[id] && prev[especie][id].puntuacion > nuevo[especie][id].puntuacion) {
                        nuevo[especie][id] = prev[especie][id];
                    }
                });
            });
            return nuevo;
        });
    }, [juzgamiento_raza]);

    useEffect(()=>{
        setVotacionesSupremo(prev => {
            const nuevo = { ...juzgamiento_supremo }
            Object.keys(nuevo).forEach(especie => {
                Object.keys(nuevo[especie]).forEach(id => {
                    if (prev[especie]?.[id] && prev[especie][id].puntuacion > nuevo[especie][id].puntuacion) {
                        nuevo[especie][id] = prev[especie][id];
                    }
                })
            })
            return nuevo
        })
    },[juzgamiento_supremo])

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY_CAMPEONATO);
            
            if (stored) {
                const parsed = JSON.parse(stored);
                setVotacionesCampeonato(parsed);
            } else {
                setVotacionesCampeonato(juzgamiento_campeonato);
            }
        } catch (error) {
            console.error("Error en la hidratación de votacionesCampeonato", error);
        }
    }, []);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY_RAZA);
            
            if (stored) {
                const parsed = JSON.parse(stored);
                setVotacionesRaza(parsed);
            } else {
                setVotacionesRaza(juzgamiento_raza);
            }
        } catch (error) {
            console.error("Error en la hidratación de votacionesRaza", error);
        }
    }, []);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY_SUPREMO);
            
            if (stored) {
                const parsed = JSON.parse(stored);
                setVotacionesSupremo(parsed);
            } else {
                setVotacionesSupremo(juzgamiento_supremo);
            }
        } catch (error) {
            console.error("Error en la hidratación de votacionesSupremo", error);
        }
    }, []);

    return <GlobalContext.Provider value={values}> {children} </GlobalContext.Provider>
}

export function useGlobalContext() {
    return useContext(GlobalContext)
}