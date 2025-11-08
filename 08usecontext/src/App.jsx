
import { createContext } from 'react'
import './App.css'
import { useState } from 'react';
import ChildA from './assets/components/childA';

//step 1create context
//step 2wrap all the child inside a provider
//step 3 pass value
//step 4 consumer l ander jake consume kr lo


 const ThemeContext = createContext();
 const UserContext=createContext();

function App() {
  const [user,setUser]=useState({name:"love"});
  const[theme,setTheme]=useState('light');

  return (
    <UserContext.Provider value={user}>
<ThemeContext.Provider value={{theme,setTheme}}>
      <div id="container" style={{backgroundColor:theme==='light'?'beige':'black'}}>
  <ChildA/>
      </div>
    </ThemeContext.Provider>
    </UserContext.Provider>
    

    // <> 
    //  <UserContext.Provider value={user}>
    //   <ChildA/>
    //  </UserContext.Provider>
    // </>
  )
}

export default App
export {UserContext}
export {ThemeContext}
