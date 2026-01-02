import { useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../../../../../app/globalcontext.jsx'
import { useState, useEffect,useMemo } from 'react'
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { IoPersonCircleSharp } from "react-icons/io5";
import Cards_Animal from '../../../../assets/cards_animal/cards_animal.jsx'
import Header from '../../../../assets/header/header.jsx'
import Swal from 'sweetalert2';
import './juzgamiento_campeonato.css'

export default function Juzgamiento_Campeonato_Proceso5(){
    const {theme, juezSeleccionado, campeonatoSeleccionado, guardarVotacionProceso5, getIdsVotacionesCampeonato, votacionesCampeonato} = useGlobalContext()
    const [animales, setAnimales] = useState([])
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [puntuaciones, setPuntuaciones] = useState({})
    const navigate = useNavigate()
    let itemsPerPage = 6

    const handlePuntuacion = (animalId, value, sexo, expositor, criador) => {
        setPuntuaciones(prev => ({ ...prev, 
            [animalId]: { 
                puntuacion: Number(value), 
                sexo: sexo, 
                expositor: expositor,
                criador: criador
            }
        }))
    }

    const getAnimales = async () => {
        try {
            const idsCampeonato = getIdsVotacionesCampeonato()
            const result = await window.api.getAnimalesCampeonato(campeonatoSeleccionado, idsCampeonato, juezSeleccionado.especie === 1 ? 'Caprino' : 'Ovino')
            if(result.success){
                setAnimales(result.result)
            }    
        } catch (error) {
            console.error(error)
        }
    }

    const setVotacion = () => {
        if (Object.keys(puntuaciones).length !== pageItems.length) {
            Swal.fire({
                icon: 'error',
                title: 'No se pudieron procesar sus datos',
                text: 'Debe realizar todas las votaciones antes de finalizar.',
                showConfirmButton: false,
                timer: 4500
            })
            return
        } else {
            Swal.fire({
                icon: 'success',
                title: 'Sus votos se han procesado correctamente',
                showConfirmButton: false,
                timer: 1500
            }).then(()=>{
                const especie = juezSeleccionado.especie === 1 ? 'Caprino' : 'Ovino'
                guardarVotacionProceso5(especie, campeonatoSeleccionado, puntuaciones)
            })
        }

    }

    const q = searchQuery.trim().toLowerCase()
    const filtered = useMemo(() => {
        if (q === '') return animales
        return animales.filter(animal => {
            const combined = [
                animal.numero_inscripcion,
                animal.expositor,
                animal.criador,
                animal.sexo,
                animal.raza,
                animal.tatuaje,
                animal.arete,
            ].filter(Boolean).join(' ').toLowerCase()
            return combined.includes(q)
        })
    }, [animales, q])

    const total = filtered.length
    const totalPages = Math.max(1, Math.ceil(total / itemsPerPage))

    const start = (currentPage - 1) * itemsPerPage
    const pageItems = filtered.slice(start, start + itemsPerPage)

    useEffect(()=>{
        getAnimales()
    }, [votacionesCampeonato])

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages)
    }, [currentPage, totalPages])
    return <>
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={5} process={'Juzgamiento por Campeonato'}/>
            </div>
            <div className='proceso4-box'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Votacion de {juezSeleccionado.especie === 1 ? 'caprinos' : 'ovinos'} por el campeonato: {campeonatoSeleccionado}</h2>
                </div>
                <div className='proceso4-box-mid-vote'>
                    <div className='proceso4-search'>
                        <div className='catalogue-controls' style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                            <input className='catalogue-search' placeholder='Buscar' value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }} />
                        </div>
                        <div>
                            <p className={`page-text ${theme === 'light' ? 'page-text-light' : 'page-text-dark'}`}>Mostrando {start + 1 <= total ? start + 1 : 0} - {Math.min(start + itemsPerPage, total)} de {total} resultados </p>
                        </div>
                        <div className='catalogue-pagination'>
                        <button className={`pagination-buttons ${theme === 'light' ? 'pagination-buttons-light' : 'pagination-buttons-dark'}`} disabled={currentPage === 1} onClick={() => setCurrentPage(p => Math.max(1, p - 1))}><FaArrowLeft/></button>
                        <p className={`text-pagination ${theme === 'light' ? 'text-pagination-light' : 'text-pagination-dark'}`}>Pagina {currentPage} / {totalPages}</p>
                        <button className={`pagination-buttons ${theme === 'light' ? 'pagination-buttons-light' : 'pagination-buttons-dark'}`} disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}><FaArrowRight/></button>
                        </div>
                    </div>
                    <div className='proceso4-mid-info'>
                        <div className='card-judge-proceso4'>
                            <div className="cards-judges-box">
                                <div className="cards-judges-icon">
                                    <IoPersonCircleSharp/>
                                </div>
                                <div className="cards-judges-info">
                                    <p>{juezSeleccionado.nombre}</p>
                                    <p>C.I. {juezSeleccionado.cedula}</p>
                                    <p>{juezSeleccionado.pais}</p>
                                    <p>{juezSeleccionado.especie === 1 ? 'Caprino' : 'Ovino'}</p>
                                </div>
                            </div>
                        </div>
                        <div className='proceso4-cards-animal-vote'>
                            {pageItems.length === 0 ? (
                                <div className={`text-table ${theme === 'light' ? 'text-table-light' : 'text-table-dark'}`}>No hay animales que coincidan</div>
                            ) : (
                            pageItems.map((animal, index)=>(
                                <div key={animal.numero_inscripcion || animal.id || index} className='cards-animal-vote'>
                                    <Cards_Animal
                                        numero_inscripcion={animal.numero_inscripcion}
                                        sexo={animal.sexo}
                                        raza={animal.raza}
                                        tatuaje={animal.tatuaje}
                                        arete={animal.arete}
                                        expositor={animal.expositor}
                                        criador={animal.criador}
                                        puntuacion={puntuaciones[animal.numero_inscripcion]?.puntuacion  ?? 0}
                                        onScore={(v) => handlePuntuacion(animal.numero_inscripcion, v, animal.sexo, animal.expositor, animal.criador)}
                                    />
                                </div>
                            )))}
                        </div>
                    </div>
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso5_inicio/seleccion_campeonato')}>Volver a la Seleccion de Categoria</button>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={setVotacion}>Terminar juzgamiento actual</button>
            </div>
        </div>
    </>
}