import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import Header from '../../../assets/header/header.jsx'
import './seleccion_categoria.css'

export default function Seleccion_Categoria_Resultados_Proceso4() {
    const {theme, seleccionarCategoriaProcesos} = useGlobalContext()
    const categorias = [
        '6 a 9 meses',
        '9 a 12 meses',
        '12 a  18 meses',
        '18 a 24 meses',
        '24 a 36 meses',
        'Mayor de 36 meses'
    ]
    const navigate = useNavigate()
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={4} process={'Juzgamiento por Categoria'}/>
            </div>
            <div className='proceso-resultados-box'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Seleccione una Categoria</h2>
                </div>
                <div className='selection-category-box-results'>
                    {categorias.map((categoria, index)=>(
                        <div key={index} className='category-card' onClick={()=>{navigate('/proceso4_inicio/seleccion_categoria_resultados/resultados'); seleccionarCategoriaProcesos(categoria)}}>
                            {categoria}
                        </div>
                    ))}
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso4_inicio')}>Volver a la Seleccion de Juez</button>
            </div>
        </div>
    )
}
