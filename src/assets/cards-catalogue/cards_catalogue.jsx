import { useState } from 'react';
import { FaArrowRight } from "react-icons/fa6";
import SweetAlert2 from "react-sweetalert2";
import './cards_catalogue.css'

export default function Cards_Catalogue({numero_inscripcion, especie, sexo, raza, tatuaje, arete, expositor, criador, categoria, fecha_nacimiento, descalifcado, motivo_descalificacion}) {
    const [swalProps, setSwalProps] = useState({
        show: false,
        title: '',
        showConfirmButton: false,
    })

    const handleVerMasClick = () => {
        setSwalProps(prev => ({ ...prev, show: true, didClose: closeAlert }))
    }

    const onConfirm = () => {
        setSwalProps(prev => ({ ...prev, show: false }))
    }

    const closeAlert = () => {
        setSwalProps(prev => ({ ...prev, show: false }))
    }

    return <>
        <div className='cards-catalogue-box'>
            <div className='cards-catalogue-inner-box'>
                <h2 className='ins-title'>{numero_inscripcion}</h2>
                <div className='cards-catalogue-information'>
                    <div className='cards-text-box'>
                        <p className='card-catalogue-text'>{especie}</p>
                    </div>
                    <div className='cards-text-box'>
                        <p className='card-catalogue-text'>{sexo}</p>
                    </div>
                </div>
                <div className='cards-catalogue-information'>
                    <div className='cards-text-box'>
                        <p className='card-catalogue-text'>{raza}</p>
                    </div>
                </div>
            </div>
            <div className='ver-mas-box'>
                <p>Ver Mas</p>
                <button onClick={handleVerMasClick}><FaArrowRight/></button>
            </div>
        </div>
        <SweetAlert2 {...swalProps} onConfirm={onConfirm}>
            <div className='swal-info1'>
                <h2 className='ins-title-swal'>{numero_inscripcion}</h2>
                <h2 className='esp-title-swal'>{especie}</h2>
            </div>
            <div className='swal-info-box'>
                <div className='swal-info2'>
                    <p><strong>Expositor: </strong> {expositor}</p>
                    <p><strong>Criador: </strong> {criador}</p>
                    <p><strong>Sexo: </strong>{sexo}</p>
                </div>
                <div className='swal-info3'>
                    <p><strong>Tatuaje: </strong>{tatuaje}</p>
                    <p><strong>Arete: </strong>{arete}</p>
                    {!descalifcado ? <p><strong>Fecha de Nacimiento: </strong>{fecha_nacimiento}</p> : ''}
                </div>
            </div>
            <div className='swal-info4'>
                {!descalifcado ? <p><strong>Categoria:</strong> {categoria}</p> : <p><strong>Motivo de Descalificacion:</strong><br/><br/>{motivo_descalificacion}</p>}
            </div>
            <button onClick={closeAlert} className='swal-info-button'>Cerrar</button>
        </SweetAlert2>
    </>
}


