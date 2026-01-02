import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState, useMemo } from 'react'
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import Swal from 'sweetalert2'
import Cards_Catalogue from '../../../assets/cards-catalogue/cards_catalogue.jsx'
import Header from '../../../assets/header/header.jsx'

export default function Participantes() {
    const {theme} = useGlobalContext()
    const [animales, setAnimales] = useState([])
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const navigate = useNavigate()
    let itemsPerPage = 8

    const q = searchQuery.trim().toLowerCase()
    const filtered = useMemo(() => {
        if (q === '') return animales
        return animales.filter(animal => {
            const combined = [
                animal.numero_inscripcion,
                animal.especie,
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

    const getAnimales = async () => {
        try{
            const result = await window.api.getAnimales()
            if(result.success){
                setAnimales(result.result)
            }
        }catch(error){
            console.error('get-animales ERROR: ', error)
        }
    }

    const generarPDf = async () =>{
        try{
            const descalificados = false
            const result = await window.api.generarPdf(animales, descalificados)
            if(result.success) return
            else if(!result.success){
                Swal.fire({
                    icon: 'error',
                    title: 'Hubo un error al generar el PDF',
                    showConfirmButton: false,
                    timer: 1500
                })
                if(result.error) console.log(result.error)
            }
        }catch(error){
            console.error(error)
        }
    }

    useEffect(()=>{
        getAnimales()
    }, [])

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages)
    }, [currentPage, totalPages])

    const start = (currentPage - 1) * itemsPerPage
    const pageItems = filtered.slice(start, start + itemsPerPage)
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={3} process={'Catalogos'}/>
            </div>
            <div className='proceso3-participantes-box'>
                <div className='proceso-search'>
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
                    <div>
                        <button className={`pdf-button ${theme === 'light' ? 'pdf-button-light' : 'pdf-button-dark'}`} onClick={generarPDf}>Descargar PDF</button>
                    </div>
                </div>

                <div className='catalogue-grid'>
                    {pageItems.length === 0 ? (
                        <div className={`text-table ${theme === 'light' ? 'text-table-light' : 'text-table-dark'}`}>No hay animales que coincidan</div>
                    ) : (
                        pageItems.map((animal, index) => (
                            <Cards_Catalogue
                                key={animal.numero_inscripcion || animal.id || index}
                                numero_inscripcion={animal.numero_inscripcion}
                                especie={animal.especie}
                                sexo={animal.sexo}
                                raza={animal.raza}
                                tatuaje={animal.tatuaje}
                                arete={animal.arete}
                                expositor={animal.expositor}
                                criador={animal.criador}
                                categoria={animal.categoria}
                                fecha_nacimiento={animal.fecha_nacimiento}
                                descalifcado={false}
                                motivo_descalificacion={''}
                            />
                        ))
                    )}
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/catalogos')}>Volver</button>
            </div>
        </div>
    )
}
