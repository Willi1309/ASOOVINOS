import { useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import Header from '../../../assets/header/header.jsx'
import Cards_Judges from '../../../assets/cards-judges/cards-judges.jsx'
import './seleccion_categoria.css'

export default function Seleccion_Categoria_Proceso4(){
    const {theme, juezSeleccionado, seleccionarCategoria} = useGlobalContext()
    const categorias = [
        '6 a 9 meses',
        '9 a 12 meses',
        '12 a  18 meses',
        '18 a 24 meses',
        '24 a 36 meses',
        'Mayor de 36 meses'
    ]
    const navigate = useNavigate()
    return <>
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={4} process={'Juzgamiento por Categoria'}/>
            </div>
            <div className='proceso4-box'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Seleccione una Categoria</h2>
                </div>
                <div className='subtitle-proceso4'>
                    <p className={`${theme === 'light' ? 'juez-text-light' : 'juez-text-dark'}`}>Este juez se especializa en {juezSeleccionado.especie === 1 ? 'Caprinos' : 'Ovinos'}</p>
                </div>
                <div className='proceso4-box-mid'>
                    <div className='card-judge'>
                        <Cards_Judges nombre={juezSeleccionado.nombre} cedula={juezSeleccionado.cedula} pais={juezSeleccionado.pais} especie={juezSeleccionado.especie === 1 ? 'Caprinos' : 'Ovinos'}/>
                    </div>
                    <div className='selection-category-box'>
                        {categorias.map((categoria, index)=>(
                            <div key={index} className='category-card' onClick={()=>{navigate('/proceso4_inicio/seleccion_categoria/juzgamiento_categoria'); seleccionarCategoria(categoria)}}>
                                {categoria}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso4_inicio')}>Volver a la Seleccion de Juez</button>
            </div>
        </div>
    </>
}