import SwitchTheme from '../switch_theme/switch_theme.jsx'
import { useGlobalContext } from "../../../app/globalcontext.jsx"
import { Fragment } from 'react'
import React from 'react'
import './header.css'

export default function Header({number_process, process}) {
    const {theme} = useGlobalContext()
    const steps = Array.from({length:8}, (_, i) => i + 1);
    return <>
        <div className='header-container'>
            <div className='process-header'>
                {steps.map((num,i)=>(
                    <Fragment key={num}>
                        <div className='circle-wrap'>
                            <div className={`circle ${number_process === num ? (theme === 'light' ? 'circle-active-light' : 'circle-active-dark') : theme === 'light' ? 'circle-light' : 'circle-dark'}`}>
                                {num}
                            </div>
                            {number_process === num && (
                                <div className={`process-text ${theme === 'light' ? 'process-text-light' : 'process-text-dark'}`}>
                                    {process}
                                </div>
                            )}
                        </div>
                        {i < steps.length - 1 && (
                            <div className={`line ${theme === 'light' ? 'line-text-light' : 'line-text-dark'}`}></div>
                        )}
                    </Fragment>
                ))}
            </div>
            <SwitchTheme />
        </div>
    </>
}