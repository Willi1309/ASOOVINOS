import { useGlobalContext } from "../../../app/globalcontext.jsx"
import { useState } from "react"
import { GoSun } from 'react-icons/go';
import { RiMoonClearFill } from 'react-icons/ri';
import ReactSwitch from "react-switch"
import './switch_theme.css'

export default function SwitchTheme(){
    const {handleSwitch, checked} = useGlobalContext()

    return <>
        <div className='switch-wrapper'>
            <ReactSwitch 
                onChange={handleSwitch}
                checked={checked}
                handleDiameter={28}
                offColor="#003b14"
                onColor="#d4eed4"
                offHandleColor="#d4eed4"
                onHandleColor="#003b14"
                height={35}
                width={70}
                borderRadius={8}
                uncheckedIcon={<div className='unchecked-icon'><RiMoonClearFill /></div>}
                checkedIcon={<div className='checked-icon'><GoSun /></div>}
                uncheckedHandleIcon={<div className='unchecked-handle-icon'><GoSun /></div>}
                checkedHandleIcon={<div className='checked-handle-icon'><RiMoonClearFill /></div>}
                className={`reactSwitch react-switch`}
                id="small-radius-switch"
            />  
        </div>

    </>
}