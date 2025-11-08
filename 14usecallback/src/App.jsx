import { useState } from 'react'
import './App.css'
import Expensivecomponent from './components/Expensivecomponent'
import Childcomponent from './components/Childcomponent';
import { useCallback } from 'react';

function App() {
const[input,setInput]=useState('');


//   const [count, setCount] = useState(0);


//  const handleClick=useCallback(()=>{
//     setCount(count+1);
//   },[ count]);

  return (
<div>
    <input
type='number'
placeholder='enter number'
value={input}
onChange={(e)=>setInput(e.target.value)}
/>
<div>
  <Expensivecomponent/>
</div>
</div>




    // <div>
    //   <div>
    //     count:{count}
    //   </div>
    //   <br/>
    //   <br/>
    //   <div>
    //     <button onClick={handleClick}>
    //       increement
    //     </button>
    //   </div>
    //   <br/>
    //   <br/>
    //   <div>
    //     <Childcomponent buttonName="click me" handleClicK={handleClick}
    //     />
    //   </div>
    // </div>
  )
}

export default App
