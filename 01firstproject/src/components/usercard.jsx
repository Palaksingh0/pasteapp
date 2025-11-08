import React from 'react'
import './Usercard.css'
import img1 from '../assets/img1.jpeg'
import maha from '../assets/maha.jpeg'
import prith from '../assets/prith.jpeg'

const Usercard = (props) => {
  return (
    <div className='user-container'>
      <p id='user-name'>{props.name}</p>
      <img id='user-image' src={props.image} alt={props.name} />
    </div>
  )
}

export default Usercard
