
import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';
import { useRef } from 'react';

function App() {
const [time,setTime]=useState(0);

let timerRef=useRef(null);


function startTimer(){
 timerRef.current= setInterval(()=>{
    setTime(time=>time+1)
  },1000);

}
function stopTimer(){
  clearInterval(timerRef.current);
  timerRef.current=null;//again null kra
  
}
function resetTimer(){
  stopTimer();//stop the timer
  setTime(0);//time reset
}







//   const [count,setCount]=useState(0);
//   let val=useRef(0);

//   let btnRef=useRef();//reference of the button
//   function handleIncreement(){
//     val.current=val.current+1;
//     console.log("val of val",val.current);
//     setCount(count+1);
//   }
// //it run on every render
//   useEffect(()=>{

// console.log("main firse rendre hua")

//   })

// function changeColor(){
//   btnRef.current.style.backgroundColor="red";
// }

  return (
    <div>
<h1>stopwatch:{time} seconds</h1>
<button onClick={startTimer}>
  start
</button>
<br/>
<br/>
<button onClick={stopTimer}>
  stop
</button>
<br/>
<br/>
<button onClick={resetTimer}>
  reset
</button>












     {/* <button ref={btnRef} onClick ={handleIncreement}>
      increement
     </button>
     <br/>
     <br/>
     <button onClick={changeColor}>
change color of 1st button
     </button>
     <br/>
     <div>
      count:{count}
     </div> */}
    </div>
     
  )
}

export default App
