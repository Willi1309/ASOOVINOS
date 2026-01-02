import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Table from '../../../assets/table/table.jsx'
import Header from '../../../assets/header/header.jsx'
import './prepista_ovinos.css'

export default function Prepista_Ovinos() {
    const [ovinos, setOvinos] = useState([])
    const {theme} = useGlobalContext()
    const navigate = useNavigate()
    const getOvinos = async () => {
        const result = await window.api.getOvinos()
        if(result.success){
            setOvinos(result.result)
        }else{
            console.error('Error al obtener ovinos: ', result.error)
        }
    }
    useEffect(()=>{
        getOvinos()
    }, [])
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={2} process={'Prepista'}/>
            </div>
            <div className='prepista-box'>
                <Table data_table={ovinos} especie='Ovino' />
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/prepista')}>Volver</button>
            </div>
        </div>
    )
}
