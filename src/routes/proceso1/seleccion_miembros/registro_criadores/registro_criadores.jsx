import { useGlobalContext } from '../../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Swal from 'sweetalert2'
import Header from '../../../../assets/header/header.jsx'
import '../../../proceso1/proceso1.css'

export default function Registro_Criadores() {
    const [nombreApellido, setNombreApellido] = useState('')
    const [ubicacion, setUbicacion] = useState('')
    const [ci, setCi] = useState('')
    const [telefono, setTelefono] = useState('')
    const [correo, setCorreo] = useState('')
    const {theme} = useGlobalContext()

    const navigate = useNavigate()

    const handleNombreApellido = (e) => {
        setNombreApellido(e.target.value)
    }
    const handleUbicacion = (e) => {
        setUbicacion(e.target.value)
    }
    const handleCi = (e) => {
        setCi(e.target.value)
    }
    const handleTelefono = (e) => {
        setTelefono(e.target.value)
    }
    const handleCorreo = (e) => {
        setCorreo(e.target.value)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if(!nombreApellido || !ubicacion || !ci || !telefono || !correo){
            Swal.fire({
                title: "ERROR!",
                text: "Ingrese todos los datos requeridos",
                 icon: "error"
            })
        }else{
            const payload = { nombre: nombreApellido, ubicacion: ubicacion, cedula: ci, telefono: telefono, correo: correo, miembro: 2}
            try{
                const result = await window.api.registrarMiembro(payload)
                if(result.success){
                    Swal.fire({
                        title: "Exito!",
                        text: "Criador registrado exitosamente",
                        icon: "success"
                    })
                    // limpiar formulario
                    setNombreApellido('')
                    setUbicacion('')
                    setCi('')
                    setTelefono('')
                    setCorreo('')
                } else {
                    Swal.fire({
                        title: "Error!",
                        text: result.error || "No se pudo registrar el criador",
                        icon: "error"
                    })
                }
            }catch(err){
                Swal.fire({
                    title: "Error!",
                    text: err?.message || "Error al registrar el criador",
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
                <h1 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Registro de Criadores</h1>
            </div>
            <form className='proceso1-form' onSubmit={handleSubmit}>
                <div className='proceso1-form-line1'>
                    <input type="text" placeholder='Nombre y Apellido' className='proceso1-nombre-apellido-input' value={nombreApellido} onChange={handleNombreApellido} required/>
                    <input type="text" placeholder='Cedula de Identidad' className='proceso1-ci-input' value={ci} onChange={handleCi} required />
                </div>
                <div className='proceso1-form-line2'>
                    <input type="text" placeholder='Telefono' className='proceso1-telefono-input' value={telefono} onChange={handleTelefono} required />
                    <input type="text" placeholder='Correo' className='proceso1-correo-input' value={correo} onChange={handleCorreo} required />
                </div>
                <div className='proceso1-form-line3'>
                    <input type="text" placeholder='Ubicacion' className='proceso1-ubicacion-input' value={ubicacion} onChange={handleUbicacion} required/>
                </div>
                <div className='proceso1-button-submit button-registro'>
                    <button type='submit' className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`}>Registrar</button>
                </div>
            </form>
        </div>
        <div className='procesos-bottom'>
            <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={()=> navigate('/seleccion_miembros')}>Volver al registro de miembros</button>                    
        </div>
    </div>
    </>
}