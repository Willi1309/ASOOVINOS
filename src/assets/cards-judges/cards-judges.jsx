import { IoPersonCircleSharp } from "react-icons/io5";
import { useGlobalContext } from '../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import './cards-judges.css'

export default function Cards_Judges({nombre, cedula, pais, especie, ruta}){
    const {seleccionarJuez} = useGlobalContext()
    const navigate = useNavigate()

    return <>
        <div className="cards-judges-box" onClick={()=>{ruta ? navigate(`${ruta}`) : null ; seleccionarJuez(cedula)}}>
            <div className="cards-judges-icon">
                <IoPersonCircleSharp/>
            </div>
            <div className="cards-judges-info">
                <p>{nombre}</p>
                <p>C.I. {cedula}</p>
                <p>{pais}</p>
                <p>{especie}</p>
            </div>
        </div>
    </>
}