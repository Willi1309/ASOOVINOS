import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import Header from '../../../assets/header/header.jsx'
import './seleccion_campeonato.css'

export default function Seleccion_Campeonato_Proceso5() {
    const {theme, seleccionarCampeonatoProcesos} = useGlobalContext()
    const campeonatos = [
        'Campeonato Menor',
        'Campeonato Joven',
        'Campeonato Adulto'
    ]
    const navigate = useNavigate()
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={5} process={'Juzgamiento por Campeonato'}/>
            </div>
            <div className='proceso-resultados-box proceso-resultados-box-campeonato'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Seleccione un Campeonato</h2>
                </div>
                <div className='selection-category-box-results'>
                    {campeonatos.map((campeonato, index)=>(
                        <div key={index} className='category-card' onClick={()=>{navigate('/proceso5_inicio/seleccion_campeonato_resultados/resultados'); seleccionarCampeonatoProcesos(campeonato)}}>
                            {campeonato}
                        </div>
                    ))}
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso5_inicio')}>Volver a la Seleccion de Juez</button>
            </div>
        </div>
    )
}
