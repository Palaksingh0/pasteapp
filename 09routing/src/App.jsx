
import './App.css'
import { createBrowserRouter, RouterProvider} from "react-router-dom";
import Home from './assets/components/home';
import About from './assets/components/about';
import Dashboard from './assets/components/dashboard';
import Navbar from './assets/components/Navbar';
import Paramcomp from './assets/components/Paramcomp';
import Courses from './assets/components/Courses';
import Mocktest from './assets/components/Mocktest';
import Reports from './assets/components/Reports';
import Notfound from './assets/components/Notfound';
const router=createBrowserRouter(
  [
{path:"/",
  element:
  <div>
    <Navbar/>
<Home/>

  </div>
  
},
{path:"/about",
  element:
  <div>
    <Navbar/>
<About/>
  </div>
},
{path:"/dashboard",
  element:
  <div>
    <Navbar/>
<Dashboard/>
  </div>,
  children:[
{path:'courses',
  element:<Courses/>
},
{path:'mock-test',
  element:<Mocktest/>
}
,{
  path:'reports',
  element:<Reports/>
}

  ]
},
{
  path:"/student/:id",
  element:
   <div>
    <Navbar/>
<Paramcomp/>
  </div>
},
{
  path:'*',
  element:<Notfound/>
}

  ]
);
function App() {
  
  return (
  <div>
    <RouterProvider router={router} />
  </div>
   )
}

export default App
