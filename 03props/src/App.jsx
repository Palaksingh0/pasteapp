import React,{useState} from 'react'
import Button from './components/button'
import Card from './components/card'

function App() {
  //use state hook
  const [count,setCount]=useState(0);
   {/*creating the function*/}
  function handleClick(){
    setCount(count+1);
  }


  return (
    
<div>
  <Button handleClick={handleClick} text="click me">
<h1>{count}</h1>
</Button>



 {/*<Card name="love babbar">
  //this is the children
<h1>best web couse</h1>
<p>trying to be consistent in this</p>
<p>will complete the course soon</p>
//children ends
 </Card>*/}
</div>
    
  )

}
export default App
