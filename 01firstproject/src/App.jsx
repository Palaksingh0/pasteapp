import Usercard from "./components/usercard.jsx";
import img1 from "./assets/img1.jpeg";
import maha from "./assets/maha.jpeg";
import prith from "./assets/prith.jpeg";


function App() {
 

  return (
    < div className="container">
      <Usercard name="palak singh" desc="desc1" image={img1} style={{"border-radius" :"10px"  }}/>
      <Usercard name="maharana pratap" desc="desc2" image={maha}  style={{"border-radius" :"10px"  }}/>
      <Usercard name=" prithviraj  chouhan" desc="desc3" image={prith}  style={{"border-radius" :"10px"  }}/>
    </div>
  )
}

export default App
