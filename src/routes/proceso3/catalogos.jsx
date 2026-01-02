import { useGlobalContext } from '../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import Cards from '../../assets/cards/cards.jsx'
import Header from '../../assets/header/header.jsx'
import descalificados from '../../assets/jpg/descalificados.jpeg'
import participantes from '../../assets/jpg/participantes.jpg'
import './catalogos.css'

export default function Catalogos() {
    const {theme} = useGlobalContext()
    const navigate = useNavigate()
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={3} process={'Catalogos'}/>
            </div>
            <div className='proceso3-box'>
                <Cards image={participantes} alt_text='catalogo_participantes' text='Catalogo de Participantes' route='/catalogos/catalogo_participantes'/>
                <Cards image={descalificados} alt_text='catalogo_descalificados' text='Catalogo de Descalificados' route='/catalogos/catalogo_descalificados'/>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/prepista')}>Volver a la Prepista</button>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso4_inicio')}>Juzgamiento por Categoria</button>
            </div>
        </div>
    )
}
