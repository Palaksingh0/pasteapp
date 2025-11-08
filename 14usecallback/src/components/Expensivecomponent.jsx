import React, { useEffect,useRef } from 'react';
import { useState ,useCallback} from 'react'

const Expensivecomponent=()=>{
 
 const [count,setCount]=useState(0);
const [text,setText]=useState('');
const previousFunction=useRef(null);

//creating a expensive function
const Expensivecalculation=useCallback(()=>{
  console.log("run expensive calculation");
  let result=0;
  for(let i=0;i<10000000;i++){
    result+=i;
  }
  return result;
},[count,text]);


useEffect(()=>{
  Expensivecalculation();
  if(previousFunction.current){
  if(previousFunction.current===Expensivecalculation){
    console.log("function not re created");
  }
  else{
    console.log("function got re created");
  }
}
else{
  previousFunction.current=Expensivecalculation;
}
},[Expensivecalculation]);



  return (
   <div>
<input
type="text"
value={text}
placeholder="type something"
onChange={(e)=>setText(e.target.value)}
/>

    <button onClick={()=>setCount(count+1)}>
    increement count:{count}
    </button>

  
   </div>
  )
}

export default Expensivecomponent;
