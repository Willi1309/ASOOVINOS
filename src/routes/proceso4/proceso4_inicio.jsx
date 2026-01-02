import { useGlobalContext } from '../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useMemo } from 'react'
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6"
import Cards_Judges from '../../assets/cards-judges/cards-judges.jsx'
import Header from '../../assets/header/header.jsx'
import './proceso4_inicio.css'

export default function Proceso4_Inicio() {
    const {theme, jueces} = useGlobalContext()
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const navigate = useNavigate()
    let itemsPerPage = 8
    
    const q = searchQuery.trim().toLowerCase()
    const filtered = useMemo(() => {
        if (q === '') return jueces
        return jueces.filter(juez => {
            const combined = [
                juez.nombre,
                juez.cedula,
                juez.pais,
                juez.especie === 1 ? 'Caprino' : 'Ovino',
            ].filter(Boolean).join(' ').toLowerCase()
            return combined.includes(q)
        })
    }, [jueces, q])
    const total = filtered.length
    const totalPages = Math.max(1, Math.ceil(total / itemsPerPage))

    const start = (currentPage - 1) * itemsPerPage
    const pageItems = filtered.slice(start, start + itemsPerPage)

    useEffect(() => {
        if (currentPage > totalPages) setCurrentPage(totalPages)
    }, [currentPage, totalPages])

    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={4} process={'Juzgamiento por Categoria'}/>
            </div>
            <div className='proceso4-box'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Juzgamiento por Categoria</h2>
                </div>
                <div className='title-proceso4'>
                    <h3 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Seleccione un Juez</h3>
                </div>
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
                <div className='cards-judges-principal-box'>
                    {pageItems.length === 0 ? (
                        <div className={`text-table ${theme === 'light' ? 'text-table-light' : 'text-table-dark'}`}>No hay jueces que coincidan</div>
                    ) : (pageItems.map((juez, index)=>(
                        <Cards_Judges key={index} nombre={juez.nombre} cedula={juez.cedula} pais={juez.pais} especie={juez.especie === 1 ? 'Caprinos' : 'Ovinos'} ruta='/proceso4_inicio/seleccion_categoria'/>
                    )))}
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/catalogos')}>Volver a los Catalogos</button>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso4_inicio/seleccion_categoria_resultados')}>Ver Resultados</button>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso5_inicio')}>Juzgamiento por Campeonato</button>
            </div>
        </div>
    )
}
