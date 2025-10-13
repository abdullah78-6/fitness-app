import { useContext } from "react";
import {Helper} from "../store/context.jsx";
import { Link } from "react-router-dom";

function Suggestion(){
    
    
    const{exercise,theme,imagemap,description,videolinks}=useContext(Helper);
    return <div className="mt-7 min-h-[calc(100vh-6rem)] p-6 mx-auto max-w-6xl">
        <div className=" text-gray-800">
        <h1 className=" text-center text-orange-600 text-4xl">THE DETAILS OF THE  EXERCISE ARE AS FOLLOW </h1>
        <div className="mt-10 flex flex-col  justify-center items-center flex-wrap gap-20">
        <img src={imagemap[exercise]} alt={exercise}/>
        <h1 className={`text-3xl capitalize ${theme?"text-white":"text-gray-800"}`}>{exercise}</h1>
        <p className={`capitalize text-3xl ${theme?"text-white":"text-gray-800"} `}>{description[exercise]}</p>
        <Link target="_blank"  className={` bg-orange-600  p-2 text-center md:p-4 lg:p-4 xl:p-4 rounded-4xl capitalize text-2xl ${theme?"text-white":"text-white"} `} to={videolinks[exercise]}>CLICK HERE TO WATCH TUTORIAL </Link>
        
       </div>
        </div>
       
        


    </div>

}
export default Suggestion;