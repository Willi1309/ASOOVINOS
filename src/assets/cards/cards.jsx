import { useNavigate } from 'react-router-dom' 
import './cards.css'

export default function Cards({image, alt_text, text, route}) {
    const navigate = useNavigate()
    return (
    <div className='card-container' onClick={()=> navigate(route)}>
        <img src={image} alt={alt_text} className='card-box'/>
        <h1 className='card-text'>{text}</h1>
    </div>
    )
}