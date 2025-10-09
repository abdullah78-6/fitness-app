import { useContext } from "react";
import { Helper } from "../store/context";
function Header(){
    const {theme}=useContext(Helper);
    return <div className="flex  justify-center items-center flex-wrap mt-10">
        <div className="w-180">
            <h1 className="text-6xl capitalize text-orange-600">push yourself harder to become better  </h1>
            <p className={`text-4xl ${theme===true? "text-white": "text-gray-800"} `}>Your all-in-one fitness companion  personalized workouts, smart nutrition plans, and real-time progress tracking.</p>
            <button className="bg-orange-600 p-4 rounded-4xl text-white mt-5 hover:bg-orange-500">BOOK-TRIALS</button>
        </div>
        <div>
          <img src="download.jpg" className="rounded-4xl" alt="fitness image"/>  
        </div>
    </div>

}
export default Header ;