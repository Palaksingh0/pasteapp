
import './App.css'

function App() {
  
function handleClick(){
  alert("i am clicked");
}
function handleMouseOver(){
  alert("para k uper mouse lekar aaye ho")
}

function handleInputChange(e){
  console.log("input me value change hui h");
  console.log("value till now",e.target.value);
}
function handlesubmit(e){
e.preventDefault();
//i am writing my custom behaviour down
alert("form submit krdu kya");
}


  return (
<div>
<button onClick={()=>alert("buton click hua h")}>

  click me
</button>
  <form onSubmit={handlesubmit}>
    <input type='text' onChange={handleInputChange}/>
    <button type='submit'>submit</button>
  </form>
  <p onMouseOver={handleMouseOver} style ={{border:"1px solid black"}}>
    i am a para</p>
    
     <button onClick={handleClick}>
      Click me
     </button>
    </div>
  )
}

export default App
