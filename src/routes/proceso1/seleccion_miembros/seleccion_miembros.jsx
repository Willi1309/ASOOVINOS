import { useGlobalContext } from "../../../../app/globalcontext.jsx"
import { useNavigate } from "react-router-dom"
import Header from '../../../assets/header/header.jsx'
import Cards from '../../../assets/cards/cards.jsx'
import expositor from '../../../assets/jpg/expositor.jpg'
import criador from '../../../assets/jpg/criador.png'
import juez from '../../../assets/jpg/juez.jpg'
import './seleccion_miembros.css'

function Seleccion_Miembros() {
  const {theme} = useGlobalContext()
  const navigate = useNavigate()
  return (
    <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
      <div className='header'>
        <Header number_process={1} process={'Registro e Inscripcion'}/>
      </div>
      <div className='inicio-box'>
        <Cards image={expositor} alt_text='Registro de Expositores' text='Registro de Expositores' route='/seleccion_miembros/registro_expositores'/>
        <Cards image={juez} alt_text='Registro de Jueces' text='Registro de Jueces' route='/seleccion_miembros/registro_jueces'/>
        <Cards image={criador} alt_text='Registro de Criadores' text='Registro de Criadores' route='/seleccion_miembros/registro_criadores'/>
      </div>
      <div className='procesos-bottom'>
        <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={()=> navigate('/')}>Inicio</button>
      </div>
    </div>
  )
}

export default Seleccion_Miembros
