import { useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../../../../app/globalcontext.jsx'
import { PiNumberCircleOne, PiNumberCircleTwo, PiNumberCircleThree } from "react-icons/pi";
import Header from '../../../assets/header/header.jsx'

export default function Resultados_Proceso7() {
    const {theme, votacionesSupremo} = useGlobalContext()
    const machos = Object.entries(votacionesSupremo['Machos']).sort((a, b) => b[1].puntuacion - a[1].puntuacion);
    const hembras =  Object.entries(votacionesSupremo['Hembras']).sort((a, b) => b[1].puntuacion - a[1].puntuacion);
    const renderRankIcon = (index) => {
        if (index === 0) return <PiNumberCircleOne />;
        if (index === 1) return <PiNumberCircleTwo />;
        if (index === 2) return <PiNumberCircleThree />;
        return null;
    };
    const navigate = useNavigate()
    return (
        <div className={`principal ${theme === 'light' ? 'principal-light' : 'principal-dark'}`}>
            <div className='header'>
                <Header number_process={7} process={'Juzgamiento Supremo'}/>
            </div>
            <div className='proceso4-resultados-box'>
                <div className='proceso4-resultados-title'>
                    <h1 className={`resultados-title ${theme === 'light' ? 'resultados-title-light' : 'resultados-title-dark'}`}>Resultados</h1>
                </div>
                <div className='proceso4-resultados-mid'>
                    <div className='proceso-resultados-caprinos proceso-resultados-caprinos-supremos'>
                        <div className='card-vote-title'>
                            <h2>Machos</h2>
                        </div>
                        <div className='cards-box-sex-order'>
                            <div className='card-vote-content'>
                                {machos.length === 0 ? (
                                    <p>No hay votaciones</p>
                                ) : (
                                    machos.map(([animalId, data], index) => (
                                        <div className='vote-row' key={animalId}>
                                            <div className='vote-row-info'>
                                                <strong className='vote-id'>{animalId}</strong>
                                                <span className='vote-score'>Especie: <strong>{data.especie}</strong></span>
                                                <span className='vote-score'>Votos Obtenidos: <strong>{data.puntuacion}</strong></span>
                                            </div>
                                            {index <= 2 && <div className='icon-vote'>{renderRankIcon(index)}</div>}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                    <div className='proceso-resultados-ovinos proceso-resultados-ovinos-supremos'>
                        <div className='card-vote-title'>
                            <h2>Hembras</h2>
                        </div>
                        <div className='cards-box-sex-order'>
                            <div className='card-vote-content'>
                                {hembras.length === 0 ? (
                                    <p>No hay votaciones</p>
                                ) : (
                                    hembras.map(([animalId, data], index) => (
                                        <div className='vote-row' key={animalId}>
                                            <div className='vote-row-info'>
                                                <strong className='vote-id'>{animalId}</strong>
                                                <span className='vote-score'>Especie: <strong>{data.especie}</strong></span>
                                                <span className='vote-score'>Votos Obtenidos: <strong>{data.puntuacion}</strong></span>
                                            </div>
                                            {index <= 2 && <div className='icon-vote'>{renderRankIcon(index)}</div>}
                                        </div>
                                    ))
                                )}
                            </div>                            
                        </div>
                    </div>
                </div>
            </div>
            <div className='procesos-bottom'>
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso7_inicio')}>Volver a la Seleccion de Jueces</button>
            </div>
        </div>
    )
}
