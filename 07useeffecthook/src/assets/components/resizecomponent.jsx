import React, { useState,useEffect } from 'react'

function Resizecomponent ()  {
    const[windowwidth,setWindowwidth]=useState(window.innerWidth);
    useEffect(()=>{
        const handleResize=()=>setWindowwidth(window.innerWidth);
      console.log("event listener added");
        window.addEventListener('resize',handleResize);//jb bhi window resize hogi handleresize function call hoga
        return()=>{
            console.log("event listener removed");
            window.removeEventListener('resize',handleResize);
        };
    },[]);
    //run on 1 render only
  return (
    <div>
      <h1>windowwidth:{windowwidth}px</h1>
    </div>
  );
}

export default Resizecomponent
