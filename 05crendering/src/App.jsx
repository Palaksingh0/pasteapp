
import './App.css'
import { useState } from 'react';
import Loginbtn from './components/loginbtn';
import Logoutbtn from './components/logoutbtn';
function App() {
  const [isloggedin,setLoggedin]=useState(false);
//early return
  if (!isloggedin){
    return(
      <Loginbtn/>
    )
  }
  //logical operators
return(
<div>
  <h1>welcome everyone to my youtube channel</h1>
  <div>
    {isloggedin && <Logoutbtn/>}
  </div>
</div>


)


//TERNARY OPERATOR
 /* return(
    <div>
      {isloggedin ? <Logoutbtn/>:<Loginbtn/>}
    </div>
  )
    */

//IF ELSE
/*if(isloggedin){
  return(
    <Logoutbtn/>
  )
}
  else{
    return(
      <Loginbtn/>
    )
  }
*/
}

export default App
