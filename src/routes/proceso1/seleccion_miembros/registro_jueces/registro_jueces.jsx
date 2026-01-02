import { useGlobalContext } from '../../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import Header from '../../../../assets/header/header.jsx'
import '../../../proceso1/proceso1.css'

export default function Registro_Jueces() {
    const {theme} = useGlobalContext()
    const [nombreApellido, setNombreApellido] = useState('')
    const [cedula, setCedula] = useState('')
    const [pais, setPais] = useState('')
    const [especie, setEspecie] = useState('')
    const [isActive, setIsActive] = useState(false)
    const [flipped, setFlipped] = useState(false)
    const [selected, setSelected] = useState('')
    const [isActive2, setIsActive2] = useState(false)
    const [flipped2, setFlipped2] = useState(false)
    const [selected2, setSelected2] = useState('')
    const navigate = useNavigate()

    const paises = [
        'Argentina','Bolivia','Brasil','Chile','Colombia','Costa Rica','Cuba',
        'Ecuador','El Salvador','España','Estados Unidos','Francia','Guatemala',
        'Honduras','México','Nicaragua','Panamá','Paraguay','Perú','Puerto Rico',
        'República Dominicana','Uruguay','Venezuela','Alemania','Italia','Portugal'
    ]

    const handleNombreApellido = (e) => {
        setNombreApellido(e.target.value)
    }
    const handleCedula = (e) => {
        setCedula(e.target.value)
    }
    const handleEspecie = (value) => {
        setEspecie(value)
    }
    const handlePais = (value) => {
        setPais(value)
    }

    const handleRegistrarJuez = async (e) => {
        e.preventDefault()
        if(!nombreApellido || !pais || !especie || !cedula){
            Swal.fire({
                title: "ERROR!",
                text: "Ingrese todos los datos requeridos",
                icon: "error"
            })
        } else{
            const payload = { nombre: nombreApellido, pais: pais, especie: especie, cedula: cedula}
            try{
                const result = await window.api.registrarJuez(payload)
                if(result.success){
                    Swal.fire({
                        title: "Exito!",
                        text: "Juez registrado exitosamente",
                        icon: "success"
                    })
                    setNombreApellido('')
                    setCedula('')
                    setPais('')
                    setEspecie('')
                    setSelected('')
                    setSelected2('')
                    setIsActive(false)
                    setIsActive2(false)
                    setFlipped(false)
                    setFlipped2(false)
                } else {
                    Swal.fire({
                        title: "Error!",
                        text: result.error || "No se pudo registrar el juez",
                        icon: "error"
                    })
                }
            }catch(err){
                Swal.fire({
                    title: "Error!",
                    text: err?.message || "Error al registrar el juez",
                    icon: "error"
                })
            }
        }
    }

    return <>
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={1} process={'Registro e Inscripcion'}/>
            </div>
            <div className='proceso1-box'>
                <div className='proceso1-title'>
                    <h1 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Registro de Jueces</h1>
                </div>
                <form className='proceso1-form' onSubmit={handleRegistrarJuez}>
                    <div className='proceso1-form-line1'>
                        <input type="text" placeholder='Nombre y Apellido' className='proceso1-nombre-apellido-input' value={nombreApellido} onChange={handleNombreApellido} required/>
                        <input type="text" placeholder='Cedula' className='proceso1-ci-input' value={cedula} onChange={handleCedula} required/>
                    </div>
                    <div className='proceso1-form-line2'>
                        <div className="dropdown dropdown-pais">
                            <div className="dropdown-btn" onClick={() => { setIsActive2(!isActive2); setFlipped2(!flipped2) }}>{selected2 ? selected2 : '- Pais de Origen -'}<span className={`caret ${flipped2 ? 'flipped' : ''}`}></span></div>
                                {isActive2 && (
                                    <div className="dropdown-content">
                                        {paises.map((pais, index) => (
                                            <div key={index} className="dropdown-item" onClick={() => { setSelected2(pais); setIsActive2(false); setFlipped2(!flipped2); handlePais(pais) }}>{pais}</div>
                                        ))}
                                    </div>
                                )}
                        </div>
                        <div className="dropdown dropdown-especie">
                            <div className="dropdown-btn" onClick={() => { setIsActive(!isActive); setFlipped(!flipped) }}>{selected ? selected : '- Especie a Juzgar -'}<span className={`caret ${flipped ? 'flipped' : ''}`}></span></div>
                                {isActive && (
                                    <div className="dropdown-content">
                                        <div className="dropdown-item" onClick={() => { setSelected('Caprinos'); setIsActive(false); setFlipped(!flipped); handleEspecie('Caprinos') }}>Caprinos</div>
                                        <div className="dropdown-item" onClick={() => { setSelected('Ovinos'); setIsActive(false); setFlipped(!flipped); handleEspecie('Ovinos') }}>Ovinos</div>
                                    </div>
                                )}
                        </div>
                    </div>
                    <div className='proceso1-button-submit button-registro'>
                        <button type='submit' className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`}>Registrar</button>
                    </div>
                </form>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={()=> navigate('/seleccion_miembros')}>Volver al Registro de Miembros</button>                    
            </div>
        </div>
    </>
}