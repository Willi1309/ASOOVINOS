import { useState, useEffect } from 'react'
import SweetAlert2 from "react-sweetalert2";
import './cards_animal.css'

export default function Cards_Animal({numero_inscripcion, sexo, raza, tatuaje, arete, expositor, criador, puntuacion = 0, onScore = () => {}}){
    const [puntuacionLocal, setPuntuacionLocal] = useState(puntuacion)
    const [swalProps, setSwalProps] = useState({
        show: false,
        title: '',
        showConfirmButton: false,
    })

    useEffect(() => {
        setPuntuacionLocal(puntuacion)
    }, [puntuacion])

    const handlePuntuacion = (e) => {
        const value = parseInt(e.target.value, 10);
        if (!isNaN(value) && value >= 0 && value <= 10) {
            setPuntuacionLocal(value);
        }
    }

    const handleVerMasClick = () => {
        setSwalProps(prev => ({ ...prev, show: true, didClose: closeAlert }))
    }

    const onConfirm = () => {
        setSwalProps(prev => ({ ...prev, show: false }))
    }

    const closeAlert = () => {
        setSwalProps(prev => ({ ...prev, show: false }))
    }

    const confirmar = () => {
        onScore(puntuacionLocal)
        setSwalProps(prev => ({ ...prev, show: false }))
    }

    return <>
        <div className='card_animal_box' onClick={handleVerMasClick}>
            <div className='card-animal-header'>
                <div className='card-animal-num-inscripcion'>
                    <h2>{numero_inscripcion}</h2>
                </div>
                <div className='card-animal-puntuacion'>
                    <h2>Puntuacion: {puntuacion}</h2>
                </div>
            </div>
            <div className='card-animal-text-info'>
                <div className='card-animal-text-box'>
                    <p>{expositor}</p>
                </div>
                <div className='card-animal-text-box'>
                    <p>{sexo}</p>
                </div>
                <div className='card-animal-text-box'>
                    <p>{criador}</p>
                </div>
                <div className='card-animal-text-box'>
                    <p>{raza}</p>
                </div>
                <div className='card-animal-text-box'>
                    <p>{tatuaje}</p>
                </div>
                <div className='card-animal-text-box'>
                    <p>{arete}</p>
                </div>
            </div>
        </div>
        <SweetAlert2 {...swalProps} onConfirm={onConfirm}>
            <div className='swal2-alert-card' >
                <h2>Califique al Animal</h2>
                <div className='swal2-puntuacion'>
                    <p>Elija una calificacion entre 0 y 10</p>
                    <div>
                        <p>Puntuacion:</p>
                        <input type="number" min={0} max={10} value={puntuacionLocal} onChange={handlePuntuacion}/>
                    </div>
                </div>
                <div>
                    <button className='calificar-button' onClick={confirmar}>Calificar</button>
                </div>
            </div>
        </SweetAlert2>
    </>
}