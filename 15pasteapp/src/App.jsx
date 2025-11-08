import Navbar from './components/Navbar';
import { Toaster } from 'react-hot-toast';
import Home from './components/Home';
import Paste from './components/Paste';
import Viewpaste from './components/Viewpaste';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'

const router= createBrowserRouter(
[{
path:"/",
element:
<div>
<Navbar/>
<Home/>
</div>

},
{
path:"/pastes",
element:
<div>
<Navbar/>
<Paste/>
</div>

},
{
path:"/pastes/:id",
element:
<div>
<Navbar/>
<Viewpaste/>
</div>

},

]
);

function App() {
  

  return (
    <div>
      <RouterProvider router={router}/>
      <Toaster position="top-center" reverseOrder={false} />


    </div>
  )
  }

      

export default App
