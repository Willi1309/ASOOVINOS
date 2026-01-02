import { useGlobalContext } from "../../../../app/globalcontext.jsx"
import Header from '../../../assets/header/header.jsx'
import Cards from '../../../assets/cards/cards.jsx'
import cabra_inicio from '../../../assets/jpg/cabra_inicio.jpeg'
import registro_inico from '../../../assets/jpg/registro_inico.jpeg'
import oveja_inicio from '../../../assets/jpg/oveja_inicio.jpg'
import { useNavigate } from 'react-router-dom'

function App() {
  const {theme} = useGlobalContext()
    const navigate = useNavigate()
  return (
    <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
      <div className='header'>
        <Header number_process={1} process={'Registro e Inscripcion'}/>
      </div>
      <div className='inicio-box'>
        <Cards image={cabra_inicio} alt_text='cabra_inicio' text='Inscripcion de Caprinos' route='/inscripcion_caprinos'/>
        <Cards image={registro_inico} alt_text='registro_inicio' text='Registro de Miembros' route='/seleccion_miembros'/>
        <Cards image={oveja_inicio} alt_text='oveja_inicio' text='Inscripcion de Ovinos' route='/inscripcion_ovinos'/>
      </div>
      <div className='procesos-bottom'>
        <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/prepista')}>Ir a la Prepista</button>
      </div>
    </div>
  )
}

export default App
