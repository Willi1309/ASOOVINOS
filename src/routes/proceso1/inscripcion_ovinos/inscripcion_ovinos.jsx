import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import Header from '../../../assets/header/header.jsx'
import '../proceso1.css'

export default function Inscripcion_Ovinos() {
    const {theme} = useGlobalContext()
    const [raza, setRaza] = useState('')
    const [registrarRaza, setRegistrarRaza] = useState('')
    const [expositor, setExpositor] = useState('')
    const [criador, setCriador] = useState('')
    const [sexo, setSexo] = useState('')
    const [categoria, setCategoria] = useState('')
    const [nInscripcion, setNinscripcion] = useState('')
    const [arete, setArete] = useState('')
    const [tatuaje, setTatuaje] = useState('')
    const [nacimiento, setNacimiento] = useState('')
    const [isActive, setIsActive] = useState(false)
    const [flipped, setFlipped] = useState(false)
    const [selected, setSelected] = useState('')
    const [isActive2, setIsActive2] = useState(false)
    const [flipped2, setFlipped2] = useState(false)
    const [selected2, setSelected2] = useState('')
    const [isActive3, setIsActive3] = useState(false)
    const [flipped3, setFlipped3] = useState(false)
    const [selected3, setSelected3] = useState('')
    const [isActive4, setIsActive4] = useState(false)
    const [flipped4, setFlipped4] = useState(false)
    const [selected4, setSelected4] = useState('')
    const [isActive5, setIsActive5] = useState(false)
    const [flipped5, setFlipped5] = useState(false)
    const [selected5, setSelected5] = useState('')
    const [criadoresLista, setCriadoresLista] = useState([])
    const [expositoresLista, setExpositoresLista] = useState([])
    const [categoriasLista, setCategoriasLista] = useState([])
    const [razasLista, setRazasLista] = useState([])
    const navigate = useNavigate()
    let sexos = ['Macho', 'Hembra']

    const handleAgregarRazas = (e) => {
        setRegistrarRaza(e.target.value)
    }

    const handleExpositor = (e) => {
        setExpositor(e)
    }

    const handleCriador = (e) => {
        setCriador(e)
    }

    const handleNinscripcion = (e) => {
        setNinscripcion(e.target.value)
    }

    const handleArete = (e) => {
        setArete(e.target.value)
    }

    const handleCategoria = (e) => {
        setCategoria(e)
    }

    const handleTatuaje = (e) => {
        setTatuaje(e.target.value)
    }

    const handleRaza = (e) => {
        setRaza(e)
    }

    const handleSexo = (e) => {
        setSexo(e)
    }

    const handleNacimiento = (e) =>{
        setNacimiento(e.target.value)
    }

    const handleRegistrarRaza = async (e) => {
        e.preventDefault()
        const payload = { nombre: registrarRaza, especie: 2}
        const result = await window.api.registrarRaza(payload)
        if(result.success){
            Swal.fire({
                title: "Exito!",
                text: "Raza registrada exitosamente",
                icon: "success"
            })
            setRegistrarRaza('')
            fetchDatos()
        }else if (result.success === false){
            Swal.fire({
                title: "Error!",
                text: "No se pudo registrar la raza",
                icon: "error"
            })
        }
    }   

    const registrarOvino = async (e) => {
        e.preventDefault()
        const payloadOvino = {
            expositor: expositor,
            criador: criador,
            categoria: categoria,
            numero_inscripcion: nInscripcion,
            especie: 'Ovino',
            sexo: sexo,
            tatuaje: tatuaje,
            fecha_nacimiento: nacimiento,
            arete: arete,
            raza: raza,
        }
        const payloadInscripcion = {
            expositor: expositor,
            fecha_inscripcion: new Date().toISOString().split('T')[0],
            numero_inscripcion: nInscripcion,
        }
        const resultOvino = await window.api.registrarAnimal(payloadOvino)
        const resultInscripcion = await window.api.registrarInscripcionCaprino(payloadInscripcion)
        if(resultOvino.success && resultInscripcion.success){
            Swal.fire({
                title: "Exito!",
                text: "Ovino registrado exitosamente",
                icon: "success"
            })
            setSelected('')
            setSelected2('')
            setSelected3('')
            setSelected4('')
            setSelected5('')
            setExpositor('')
            setCriador('')
            setCategoria('')
            setNinscripcion('')
            setArete('')
            setTatuaje('')
            setNacimiento('')
            setSexo('')
            setRaza('')
            fetchDatos()
        }else if (resultOvino.success === false){
            Swal.fire({
                title: "Error!",
                text: resultOvino.error || "No se pudo registrar el ovino",
                icon: "error"
            })
        }else if (resultInscripcion.success === false){
            Swal.fire({
                title: "Error!",
                text: resultInscripcion.error || "No se pudo registrar el numero de inscripcion del ovino",
                icon: "error"
            })
        }
    }

    const fetchDatos = async () => {
        const resultCriadores = await window.api.getCriadores()
        const resultExpositores = await window.api.getExpositores()
        const resultCategorias = await window.api.getCategorias()
        const resultRazas = await window.api.getRazas()
        if(resultCriadores.success && resultExpositores.success && resultCategorias.success && resultRazas.success){
            setCriadoresLista(resultCriadores.result.map(item => item.nombre))
            setExpositoresLista(resultExpositores.result.map(item => item.nombre))
            setCategoriasLista(resultCategorias.result.map(item => item.nombre_categoria))
            setRazasLista(resultRazas.result.filter(item => item.id_especie === 2).map(item => item.nombre))
        }else{
            console.error('Error fetching data')
        }
    }

    useEffect(() => {
        fetchDatos()
    }, [])

    return <>
    <div className={`principal proceso1-principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
        <div className='header'>
            <Header number_process={1} process={'Registro e Inscripcion'}/>
        </div>
        <div className='proceso1-box-animales'>
            <div className='proceso1-title'>
                <h1 className={`title-text ${theme === 'light' ? 'title-text-light' : 'title-text-dark'}`}>Inscripcion de Ovinos</h1>
            </div>
            <form className={`proceso1-form-animales ${theme === 'light' ? 'proceso1-form-animales-light' : 'proceso1-form-animales-dark'}`} onSubmit={registrarOvino}>
                <div className='proceso1-form-line1'>
                    <div className="dropdown dropdown-expositor">
                        <div className="dropdown-btn" onClick={() => { setIsActive(!isActive); setFlipped(!flipped) }}>{selected ? selected : '- Nombre del Expositor-'}<span className={`caret ${flipped ? 'flipped' : ''}`}></span></div>
                            {isActive && (
                                <div className="dropdown-content">
                                    {expositoresLista.map((expositor, index) => (
                                        <div key={index} className="dropdown-item" onClick={() => { setSelected(expositor); setIsActive(false); setFlipped(!flipped); handleExpositor(expositor) }}>{expositor}</div>
                                    ))}
                                </div>
                            )}
                    </div>
                    <div className="dropdown dropdown-criador">
                        <div className="dropdown-btn" onClick={() => { setIsActive2(!isActive2); setFlipped2(!flipped2) }}>{selected2 ? selected2 : '- Nombre del Criador -'}<span className={`caret ${flipped2 ? 'flipped' : ''}`}></span></div>
                            {isActive2 && (
                                <div className="dropdown-content">
                                    {criadoresLista.map((criador, index) => (
                                        <div key={index} className="dropdown-item" onClick={() => { setSelected2(criador); setIsActive2(false); setFlipped2(!flipped2); handleCriador(criador) }}>{criador}</div>
                                    ))}
                                </div>
                            )}
                    </div>
                </div>
                <div className='proceso1-form-line2'>
                    <div className="dropdown dropdown-categoria">
                        <div className="dropdown-btn" onClick={() => { setIsActive3(!isActive3); setFlipped3(!flipped3) }}>{selected3 ? selected3 : '- Categoria -'}<span className={`caret ${flipped3 ? 'flipped' : ''}`}></span></div>
                            {isActive3 && (
                                <div className="dropdown-content">
                                    {categoriasLista.map((categoria, index) => (
                                        <div key={index} className="dropdown-item" onClick={() => { setSelected3(categoria); setIsActive3(false); setFlipped3(!flipped3); handleCategoria(categoria) }}>{categoria}</div>
                                    ))}
                                </div>
                            )}
                    </div>
                    <input type="number" placeholder='Nro de Planilla de Inscripcion' className='proceso1-inscripcion-input' value={nInscripcion} onChange={handleNinscripcion} required/>
                </div>
                <div className='proceso1-form-line3'>
                    <input type="text" placeholder='Arete' className='proceso1-arete-input' value={arete} onChange={handleArete} required/>
                    <div className="dropdown dropdown-sexo">
                        <div className="dropdown-btn" onClick={() => { setIsActive4(!isActive4); setFlipped4(!flipped3) }}>{selected4 ? selected4 : '- Sexo -'}<span className={`caret ${flipped4 ? 'flipped' : ''}`}></span></div>
                            {isActive4 && (
                                <div className="dropdown-content">
                                    {sexos.map((sexo, index) => (
                                        <div key={index} className="dropdown-item" onClick={() => { setSelected4(sexo); setIsActive4(false); setFlipped4(!flipped4); handleSexo(sexo) }}>{sexo}</div>
                                    ))}
                                </div>
                            )}
                    </div>                
                </div>
                <div className='proceso1-form-line4'>
                    <input type="text" placeholder='Tatuaje' className='proceso1-tatuaje-input' value={tatuaje} onChange={handleTatuaje} required/>
                    <input type="text" placeholder='Fecha de Nacimiento' className='proceso1-nacimiento-input' value={nacimiento} onChange={handleNacimiento} required/>
                </div>
                <div className='proceso1-form-line5'>
                    <div className="dropdown dropdown-razas">
                        <div className="dropdown-btn" onClick={() => { setIsActive5(!isActive5); setFlipped5(!flipped5) }}>{selected5 ? selected5 : '- Raza -'}<span className={`caret ${flipped5 ? 'flipped' : ''}`}></span></div>
                            {isActive5 && (
                                <div className="dropdown-content">
                                    {razasLista.map((raza, index) => (
                                        <div key={index} className="dropdown-item" onClick={() => { setSelected5(raza); setIsActive5(false); setFlipped5(!flipped5); handleRaza(raza) }}>{raza}</div>
                                    ))}
                                </div>
                            )}
                    </div>
                    <button type='submit' className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`}>Registrar Ovino</button>                    
                </div>
            </form>
            <div className={`proceso1-form-raza ${theme === 'light' ? 'proceso1-form-raza-light' : 'proceso1-form-raza-dark'}`}>
                <input type="text" placeholder='Nombre de la Raza' className='proceso1-raza-input' value={registrarRaza} onChange={handleAgregarRazas} required/>
                <button type='submit' className={`proceso1-button proceso1-button-raza ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={handleRegistrarRaza}>Registrar Raza</button>
            </div>
        </div>
        <div className='procesos-bottom'>
            <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={()=> navigate('/')}>Volver</button>
        </div>
    </div>
    </>
}