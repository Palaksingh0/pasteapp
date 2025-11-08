import React from 'react'
import { useNavigate } from 'react-router-dom';
const home = () => {
const navigate=useNavigate();
function handleClick(){
    navigate('/about');
}


  return (
    <div>
      homepage
      <button onClick={handleClick}>
        Move to About Page
      </button>
    </div>
  )
}

export default home
