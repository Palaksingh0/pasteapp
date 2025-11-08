
import { useState } from 'react'
import './App.css'

function App() {
 const [count,setCount]=useState(0);
//creating a expensive function
function expensivetask(num){
  console.log("inside expensive task");
  for(let i=0;i<=10000000;i++){
    return num*2;//doubling the number
  }
}

let doublevalue=expensivetask(4);

  return (
   <div>
    <button onClick={()=>setCount(count+1)}>
    increement
    </button>

    <div>
      count:{count}
    </div>

    <div>
      double:{doublevalue}
    </div>
   </div>
  )
}

export default App
