import App from "../assets/app.jpg"
import { useContext } from "react";
import {Helper} from "../store/context.jsx";
function Application(){
    const {theme}=useContext(Helper);
    return <div className="mt-10 flex  justify-center items-center flex-wrap" id="app">
        <div className="w-60 md:w-120">
            <h1 className="text-orange-600 text-2xl md:text-3xl lg:text-3xl md:text-3xl uppercase">download our mobile application</h1>
            <p className={`text-2xl capitalize ${theme?"text-white":"text-gray-800"} `}>here you can get a proper exercise and proper diet plan of your workout </p>
        </div>
        <div>
            <img src={App} alt="mobile application "/>
        </div>

    </div>


}
export default Application ;