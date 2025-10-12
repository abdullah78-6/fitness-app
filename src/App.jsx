import Navbar from "./components/navbar"
import { Provides } from "./store/context"
import { useContext } from "react"
import { Helper } from "./store/context"
import Login from "./components/login";
import Header from "./components/header";
import Exercise from "./components/exercises";
import Footer from "./components/footer";
import { Outlet } from "react-router-dom";

function Inner(){
  const {pop,theme,settheme}=useContext(Helper);
  
  return <div className={`${theme===true?"bg-gray-800 text-white transition ease-in-out duration-500 ":"transition ease-in-out duration-500"}`} >
      <Navbar/>
      {pop&&<Login/>}
      <Outlet/>
      {/* <Header/> */}
      {/* <Exercise/> */}
      <Footer/>
  </div>
}
function App() {
  return <div >
    <Provides>
      <Inner/>
    
      
    </Provides>

  </div>

}

export default App
