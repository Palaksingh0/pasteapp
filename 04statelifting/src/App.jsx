import Card from './components/card'
import './App.css'
import { useState } from 'react'
//parent
function App() {
 //create state,manage state,change state,sabhi child me state ko sync karwao
const[name,setName]=useState('');
  return (
   <div>
   <Card title="card1" name={name} setName={setName}/>
   <Card title="card2" name={name} setName={setName}/>
   {/*case 1
   <p>i am inside parent component and value of name is {name}</p>*/}
   </div>
   
  )
}

export default App
