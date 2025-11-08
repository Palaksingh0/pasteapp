import React from 'react'
{/*passing props as function*/}
const Button = (props) => {
  return (
    <div>
        {props.children}
<button onClick={props.handleClick}>
      {props.text}
   </button>


    </div>
    
  )
}


export default Button
