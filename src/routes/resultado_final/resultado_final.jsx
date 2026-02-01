import { useGlobalContext } from '../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from '../../assets/header/header.jsx'
import Swal from 'sweetalert2'
import './resultado_final.css'

export default function Resultado_Final() {
    const {theme, getGanadores, getGanadorMiembro} = useGlobalContext()
    const [animales, setAnimales] = useState([])
    const [criador, setCriador] = useState([])
    const [expositor, setExpositor] = useState([])
    const [expositorPuntos, setExpositorPuntos] = useState([])
    const [criadorPuntos, setCriadorPuntos] = useState([])
    const navigate = useNavigate()

    const animalesGanadores = async () =>{
        try{
            const ganadores = getGanadores()
            const result = await window.api.getAnimalesSupremos(ganadores)
            if(result.success){
                setAnimales(result.result)
            }
        } catch (error) {
            console.error(error)
        }
    }

    const criadorGanador = async () =>{
        try{
            const ganador = getGanadorMiembro('criador')
            const result = await window.api.getMiembroGanador(ganador[0], 'criadores')
            if(result.success){
                setCriadorPuntos(ganador[1])
                setCriador(result.result)
            }
        } catch (error) {
            console.error(error)
        }
    }

    const expositorGanador = async () =>{
        try{
            const ganador = getGanadorMiembro('expositor')
            const result = await window.api.getMiembroGanador(ganador[0], 'expositores')
            if(result.success){
                setExpositorPuntos(ganador[1])
                setExpositor(result.result)
            }
        } catch (error) {
            console.error(error)
        }
    }

    const reiniciarSistema = () => {
        Swal.fire({
                icon: 'question',
                title: '¿Desea terminar el juzgamiento?',
                text: "Al aceptar, se borraran todas las votaciones y volvera al inicio del sistema",
                showCancelButton: true,
                cancelButtonText: "Cancelar",
                showConfirmButton: true,
                confirmButtonText: "Aceptar",
            }).then((result)=>{
                if(result.isConfirmed){
                    localStorage.clear()
                    navigate('/')
                    window.location.reload()
                }
            })
    }

    useEffect(()=>{
        animalesGanadores()
        criadorGanador()
        expositorGanador()
    },[])
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={8} process={'Resultado Final'}/>
            </div>
            <div className='proceso4-box'>
                <div className='title-proceso4'>
                    <h2 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Resultado Final y Ganadores</h2>
                </div>
                <div className='winners-box'>
                    <div className='winners-exhibitor-box'>
                        <div className='winners-exhibitor-box2'>
                            {expositor.length ===  0 ? (
                                <div className={`text-no-exhibitor ${theme === 'light' ? 'text-no-exhibitor-light' : 'text-no-exhibitor-dark'}`}>Todavia no hay un expositor ganador</div>
                            ) : expositor.map((dato, index)=>(
                                <div key={index}>
                                    <div className='title-expositor'>
                                        <h2 className='title-expositor-light'>Expositor</h2>
                                    </div>
                                    <div className='card_exhibitor_box'>
                                        <div className='card-exhibitor-header'>
                                            <div className='card-exhibitor-nombre'>
                                                <h1>{dato.nombre}</h1>
                                            </div>
                                        </div>
                                        <div className='card-exhibitor-text-info'>
                                            <div className='card-exhibitor-text-box'>
                                                <p><strong>Puntuacion Total: {expositorPuntos}pts</strong></p>
                                            </div>
                                            <div className='card-exhibitor-text-box'>
                                                <p>{dato.cedula}</p>
                                            </div>
                                            <div className='card-exhibitor-text-box'>
                                                <p>{dato.ubicacion}</p>
                                            </div>
                                            <div className='card-exhibitor-text-box'>
                                                <p>{dato.telefono}</p>
                                            </div>
                                            <div className='card-exhibitor-text-box'>
                                                <p>{dato.correo}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='winners-breeder-box'>
                        <div className='winners-breeder-box2'>
                            {criador.length ===  0 ? (
                                <div className={`text-no-breeder ${theme === 'light' ? 'text-no-breeder-light' : 'text-no-breeder-dark'}`}>Todavia no hay un criador ganador</div>
                            ) : criador.map((dato, index)=>(
                                <div key={index}>
                                    <div className='title-criador'>
                                        <h2 className='title-criador-light'>Criador</h2>
                                    </div>
                                    <div className='card_breeder_box'>
                                        <div className='card-breeder-header'>
                                            <div className='card-breeder-nombre'>
                                                <h1>{dato.nombre}</h1>
                                            </div>
                                        </div>
                                        <div className='card-breeder-text-info'>
                                            <div className='card-breeder-text-box'>
                                                <p><strong>Puntuacion Total: {criadorPuntos}pts</strong></p>
                                            </div>
                                            <div className='card-breeder-text-box'>
                                                <p>{dato.cedula}</p>
                                            </div>
                                            <div className='card-breeder-text-box'>
                                                <p>{dato.ubicacion}</p>
                                            </div>
                                            <div className='card-breeder-text-box'>
                                                <p>{dato.telefono}</p>
                                            </div>
                                            <div className='card-breeder-text-box'>
                                                <p>{dato.correo}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='winners-animals-box'>
                        <div className='title-winners-animals-box'>
                            <h3 className='title-text-light'>Animales</h3>
                        </div>
                        <div className='winners-animals-box2'>
                            {animales.length ===  0 ? (
                                <div className={`no-winners-text ${theme === 'light' ? 'no-winners-text-light' : 'no-winners-text-dark'}`}>Todavia no hay ganadores</div>
                            ) : animales.map((animal, index)=>(
                                <div key={index}>
                                    <div className='title-sexo'>
                                        <h2 className='title-sexo-light'>{animal.sexo}</h2>
                                    </div>
                                    <div className='card_winner_animal_box'>
                                        <div className='card-winner-header'>
                                            <div className='card-winner-num-inscripcion'>
                                                <h1>{animal.numero_inscripcion}</h1>
                                            </div>
                                        </div>
                                        <div className='card-winner-text-info'>
                                            <div className='card-winner-text-box'>
                                                <p>{animal.expositor}</p>
                                            </div>
                                            <div className='card-winner-text-box'>
                                                <p>{animal.especie}</p>
                                            </div>
                                            <div className='card-winner-text-box'>
                                                <p>{animal.criador}</p>
                                            </div>
                                            <div className='card-winner-text-box'>
                                                <p>{animal.raza}</p>
                                            </div>
                                            <div className='card-winner-text-box'>
                                                <p>Tatuaje: {animal.tatuaje}</p>
                                            </div>
                                            <div className='card-winner-text-box'>
                                                <p>Arete: {animal.arete}</p>
                                            </div>
                                            <div className='card-winner-text-box'>
                                                <p>{animal.fecha_nacimiento}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso7_inicio')}>Volver a Juzgamiento Supremo</button>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={reiniciarSistema}>Terminar Juzgamiento</button>
            </div>
        </div>
    )
}
