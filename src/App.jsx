import Navbar from "./components/navbar"
import { Provides } from "./store/context"
import { useContext } from "react"
import { Helper } from "./store/context"
import Login from "./components/login";
import Header from "./components/header";
function Inner(){
  const {pop}=useContext(Helper);
  return <div>
      <Navbar/>
      {pop&&<Login/>}
      <Header/>
  </div>
}
function App() {
  return <div>
    <Provides>
      <Inner/>
    
      
    </Provides>

  </div>

}

export default App
