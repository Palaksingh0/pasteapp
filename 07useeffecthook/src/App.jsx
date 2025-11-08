
import { useEffect } from 'react'
import './App.css'
import { useState } from 'react'
import Loggercomponent from './assets/components/loggercomponent'
import Timercomponent from './assets/components/timercomponent'
import Resizecomponent from './assets/components/resizecomponent'
import Multieffectcomponent from './assets/components/multieffectcomponent'

function App() {
  //const [count,setCount]=useState(0);
//const [total,setTotal]=useState(1);
  //first=side effect function
  //second=clean up function
  //third=comma seprated dependency list
  
  //variation 1=run on every render
 
 /*
useEffect(()=>{
  alert("i will run on each render")
})
  

//variation 2=run only on first render

useEffect(()=>{
  alert("i will run on only 1 render");
},[])
//variation 3

useEffect(()=>{
  alert("i will run every time when count is updated")

},[count])

//variation 4=multiple dependicies
useEffect(()=>{
  alert("i will run everytime when count/total is updated")
},[count,total])

//variation 5=adding a cleanup function
useEffect(()=>{
  alert("count is updated")
  return()=>{
    alert("count is unmounted from ui");
  }
},[count])


function handleClick(){
  setCount(count+1);
 
}

function handleClickTotal(){
   setTotal(total+1);
}
*/
  return (
   <div>
   {/*<Loggercomponent/>
    <Timercomponent/>
    <Resizecomponent/>*/}
     <Multieffectcomponent/>
   
    
    
  

  {/* <button onClick={handleClick}>
update count
   </button>
   <br/>
   count is:{count}

   <br/>
   <button onClick={handleClickTotal}>
    update total
   </button>
   <br/>
   total is:{total}*/}
   </div>
      
  )

}

export default App
