import { useNavigate } from 'react-router-dom'
import { useGlobalContext } from '../../../../../app/globalcontext.jsx'
import { PiNumberCircleOne, PiNumberCircleTwo, PiNumberCircleThree } from "react-icons/pi";
import Header from '../../../../assets/header/header.jsx'

export default function Resultados_Proceso5() {
    const {theme, campeonatoSeleccionadoProcesos, votacionesCampeonato} = useGlobalContext()

    const entriesCaprinos = Object.entries(votacionesCampeonato?.['Caprinos']?.[campeonatoSeleccionadoProcesos] || {})
    const machosCaprinos = entriesCaprinos.filter(([_, data]) => data.sexo === 'Macho').sort((a, b) => b[1].puntuacion - a[1].puntuacion);
    const hembrasCaprinos = entriesCaprinos.filter(([_, data]) => data.sexo === 'Hembra').sort((a, b) => b[1].puntuacion - a[1].puntuacion);

    const entriesOvinos = Object.entries(votacionesCampeonato?.['Ovinos']?.[campeonatoSeleccionadoProcesos] || {})
    const machosOvinos = entriesOvinos.filter(([_, data]) => data.sexo === 'Macho').sort((a, b) => b[1].puntuacion - a[1].puntuacion);
    const hembrasOvinos = entriesOvinos.filter(([_, data]) => data.sexo === 'Hembra').sort((a, b) => b[1].puntuacion - a[1].puntuacion);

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
                <Header number_process={5} process={'Juzgamiento por Campeonato'}/>
            </div>
            <div className='proceso4-resultados-box'>
                <div className='proceso4-resultados-title'>
                    <h3 className={`resultados-title ${theme === 'light' ? 'resultados-title-light' : 'resultados-title-dark'}`}>Resultados del {campeonatoSeleccionadoProcesos}</h3>
                </div>
                <div className='proceso4-resultados-mid'>
                    <div className='proceso-resultados-caprinos'>
                        <div className='card-vote-title'>
                            <h2>Caprinos</h2>
                        </div>
                        <div className='cards-box-sex-order'>
                            <div className='card-vote-content'>
                                <h3>Machos</h3>
                                {machosCaprinos.length === 0 ? (
                                    <p>No hay votaciones</p>
                                ) : (
                                    machosCaprinos.map(([animalId, data], index) => (
                                        <div className='vote-row' key={animalId}>
                                            <div className='vote-row-info'>
                                                <strong className='vote-id'>{animalId}</strong>
                                                <span className='vote-score'>Votos Obtenidos: <strong>{data.puntuacion}</strong></span>
                                            </div>
                                            {index <= 2 && <div className='icon-vote'>{renderRankIcon(index)}</div>}
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className='card-vote-content'>
                                <h3>Hembras</h3>
                                {hembrasCaprinos.length === 0 ? (
                                    <p>No hay votaciones</p>
                                ) : (
                                    hembrasCaprinos.map(([animalId, data], index) => (
                                        <div className='vote-row' key={animalId}>
                                            <div className='vote-row-info'>
                                                <strong className='vote-id'>{animalId}</strong>
                                                <span className='vote-score'>Votos Obtenidos: <strong>{data.puntuacion}</strong></span>
                                            </div>
                                            {index <= 2 && <div className='icon-vote'>{renderRankIcon(index)}</div>}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                    <div className='proceso-resultados-ovinos'>
                        <div className='card-vote-title'>
                            <h2>Ovinos</h2>
                        </div>
                        <div className='cards-box-sex-order'>
                            <div className='card-vote-content'>
                                <h3>Machos</h3>
                                {machosOvinos.length === 0 ? (
                                    <p>No hay votaciones</p>
                                ) : (
                                    machosOvinos.map(([animalId, data], index) => (
                                        <div className='vote-row' key={animalId}>
                                            <div className='vote-row-info'>
                                                <strong className='vote-id'>{animalId}</strong>
                                                <span className='vote-score'>Votos Obtenidos: <strong>{data.puntuacion}</strong></span>
                                            </div>
                                            {index <= 2 && <div className='icon-vote'>{renderRankIcon(index)}</div>}
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className='card-vote-content'>
                                <h3>Hembras</h3>
                                {hembrasOvinos.length === 0 ? (
                                    <p>No hay votaciones</p>
                                ) : (
                                    hembrasOvinos.map(([animalId, data], index) => (
                                        <div className='vote-row' key={animalId}>
                                            <div className='vote-row-info'>
                                                <strong className='vote-id'>{animalId}</strong>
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
                <button className={`proceso1-button ${theme === 'light' ? 'proceso1-button-light' : 'proceso1-button-dark'}`} onClick={() =>navigate('/proceso5_inicio/seleccion_campeonato_resultados')}>Volver a la Seleccion de Campeonato</button>
            </div>
        </div>
    )
}
