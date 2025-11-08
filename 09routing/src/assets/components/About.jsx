import React from 'react'
import { useNavigate } from 'react-router-dom'

const about = () => {
    const navigate=useNavigate();
  function handleclick(){
    navigate('/dashboard');
  }
  return (
    <div>
      about page
      <button onClick={handleclick}>
        move to dashboard
      </button>
    </div>
  )
}

export default about
