import React from 'react'

const card = (props) => {
  return (
    <div>
     <input type='text' onChange={(e)=>props.setName(e.target.value)}></input>
     
  
    <p>name state variable ki value inside {props.title}:{props.name}</p>
    </div>
  )
}

export default card
