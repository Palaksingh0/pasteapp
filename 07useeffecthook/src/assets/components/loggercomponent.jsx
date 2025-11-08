import React, {useState, useEffect } from 'react'


function loggercomponent ()  {
    const[count,setCount]=useState(0);

    useEffect(()=>{
        console.log("count changed",count);
    });//run on every render
  return (
    <div>
      <h1>count:{count}</h1>{/*this will print the count*/ }
      <button onClick={()=>setCount(count+1)}>increement</button>
    </div>
  );
}

export default loggercomponent
