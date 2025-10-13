import { useContext } from "react";
import { Helper } from "../store/context";
import { FaMoon } from "react-icons/fa";
import { BsFillSunFill } from "react-icons/bs";
import { Link } from "react-router-dom";
function Navbar(){
    const {setnav,nav,setpop,theme,settheme}=useContext(Helper);
    return <div className={`flex items-center justify-between  px-8 py-4 flex-row shadow-lg ${theme?"bg-gray-900 text-white":"bg-white"}  text-lg top-0 z-50 text-gray-700 uppercase`}>
        <h1 className=" text-xl mb-3 lg:text-4xl md:text-4xl xl:text-4xl text-orange-600 cursor-pointer ">FITNESS<span className={`${theme?"text-white":"text-gray-800 "}`}>-APP</span></h1>
        <ul className=" hidden md:flex  justify-center items-center gap-6 cursor-pointer flex-wrap text-2xl lg:flex  justify-center items-center gap-6 cursor-pointer flex-wrap text-2xl xl:flex  justify-center items-center gap-6 cursor-pointer flex-wrap text-2xl">
            <Link to="/" onClick={()=>setnav("HOME")} className={`${nav==="HOME"?" border-b-4 rounded border-b-orange-600 ":""}`}>HOME</Link>
            <a href="#app" onClick={()=>setnav("MOBILE-APP")} className={`${nav==="MOBILE-APP"?" border-b-4 rounded border-b-orange-600":""}`}>MOBILE-APP</a>
            <a href="#top" onClick={()=>setnav("EXERCISES")} className={`${nav==="EXERCISES"?" border-b-4 rounded border-b-orange-600":""}`}>TOP EXERCISES</a>
            <a href="#foot" onClick={()=>setnav("CONTACT")} className={`${nav==="CONTACT"?" border-b-4 rounded border-b-orange-600":""}`}>CONTACT-US</a>
            
        </ul>
        <div className=" flex items-center gap-4 mt-3  ">
            
            <button className="bg-orange-600 p-2 text-sm rounded-4xl text-white hover:bg-orange-500  md:text-3xl md:p-4 lg:text-3xl lg:p-4 sm:text-3xl sm:p-4 xl:text-3xl xl:p-4" onClick={()=>setpop(true)}>SIGN-UP</button>
            
            
            {theme ? <button  onClick={()=>settheme(false)}     className="text-2xl "><FaMoon /></button>:<button className="text-2xl " onClick={()=>settheme(true)}><BsFillSunFill /></button>}
    </div>
        
        
    </div>

}
export default Navbar;