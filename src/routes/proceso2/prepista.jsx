import { useGlobalContext } from '../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import Cards from '../../assets/cards/cards.jsx'
import Header from '../../assets/header/header.jsx'
import oveja_inicio from '../../assets/jpg/oveja_prepista.jpg'
import cabra_inicio from '../../assets/jpg/cabra_prepista.jpg'

export default function Prepista() {
    const {theme} = useGlobalContext()
    const navigate = useNavigate()
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={2} process={'Prepista'}/>
            </div>
            <div className='proceso2-box'>
                <Cards image={cabra_inicio} alt_text='cabra_prepista' text='Revision de Caprinos' route='/prepista/prepista_caprinos'/>
                <Cards image={oveja_inicio} alt_text='oveja_prepista' text='Revision de Ovinos' route='/prepista/prepista_ovinos'/>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/')}>Volver al Inicio</button>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/catalogos')}>Ir a los Catalogos</button>
            </div>
        </div>
    )
}
