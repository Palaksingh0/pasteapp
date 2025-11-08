
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react';
import './App.css'
import { decrement, increment,incrementByAmount,reset } from './assets/features/counter/counterSlice';

function App() {
  const [amount,setAmount]=useState(0);//creating amount state variable
 const count=useSelector((state)=>state.counter.value);
 const dispatch=useDispatch();

 function handleincreementClick(){
  dispatch(increment());
 }
 function handleDecreementClick(){
  dispatch(decrement());
 }
 function handleResetClick(){
  dispatch(reset());
 }
 //for payload
 function handleIncamounttClick(){
  dispatch(incrementByAmount(amount));//payload
 }
  return (
    <div className='conatiner'>
     <button onClick={handleincreementClick}>+</button>
      <p>count:{count}</p>
     <button onClick={handleDecreementClick}>-</button>
     <br/>
     <br/>
     <button onClick={handleResetClick}>reset</button>
      <br/>
     <br/>
     <input
     type='number'
     value={amount}
     placeholder='enter amount'
     onChange={(e)=>setAmount(e.target.value)}
     
     />
     <br/>
     <br/>
     <button onClick={handleIncamounttClick}>inc by amount</button>
    </div>
  )
}

export default App
