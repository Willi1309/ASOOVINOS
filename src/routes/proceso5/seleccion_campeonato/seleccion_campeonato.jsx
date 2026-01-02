import { useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { useEffect } from 'react'
import Header from '../../../assets/header/header.jsx'
import Cards_Judges from '../../../assets/cards-judges/cards-judges.jsx'
import './seleccion_campeonato.css'

export default function Seleccion_Campeonato_Proceso5(){
    const { theme, juezSeleccionado, seleccionarCampeonato} = useGlobalContext()
    const campeonatos = [
        'Campeonato Menor',
        'Campeonato Joven',
        'Campeonato Adulto'
    ]
    const navigate = useNavigate()

    return <>
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={5} process={'Juzgamiento por Campeonato'}/>
            </div>
            <div className='proceso4-box'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Seleccione un campeonato</h2>
                </div>
                <div className='subtitle-proceso4'>
                    <p className={`${theme === 'light' ? 'juez-text-light' : 'juez-text-dark'}`}>Este juez se especializa en {juezSeleccionado.especie === 1 ? 'Caprinos' : 'Ovinos'}</p>
                </div>
                <div className='proceso4-box-mid'>
                    <div className='card-judge'>
                        <Cards_Judges nombre={juezSeleccionado.nombre} cedula={juezSeleccionado.cedula} pais={juezSeleccionado.pais} especie={juezSeleccionado.especie === 1 ? 'Caprinos' : 'Ovinos'}/>
                    </div>
                    <div className='selection-category-box'>
                        {campeonatos.map((campeonato, index)=>(
                            <div key={index} className='category-card' onClick={()=>{navigate('/proceso5_inicio/seleccion_campeonato/juzgamiento_campeonato'); seleccionarCampeonato(campeonato)}}>
                                {campeonato}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso5_inicio')}>Volver a la Seleccion de Juez</button>
            </div>
        </div>
    </>
}