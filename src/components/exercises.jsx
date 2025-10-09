import { useContext } from "react";
import { Helper } from "../store/context";
function Exercise(){
    const {data,setdata,theme}=useContext(Helper);
    return <div className="mt-10">
        <h1 className="text-4xl  text-center text-orange-600">OUR EXERCISE PLAN </h1>
        <p className={`${theme===true?"text-white":"text-gray-800"} mt-5 uppercase text-center text-2xl `}>a structured 4-week training program designed to improve your strength, endurance, flexibility, and overall fitness.</p>
        <div className="flex justify-center items-center gap-20 mt-10 flex-wrap ">
            {data.map((item)=>(
                <div key={item.id} className="shadow-lg bg-white w-auto capitalize ">
                    <img src={item.gifUrl} alt={item.name}/>
                    <h1 className="text-3xl ">{item.name}</h1>
                    <p className="text-sm">{item.bodyPart}</p>
                    <p>{item.target}</p>
                    <p>{item.equipment}</p>
                    <p>{item.category}</p>

                </div>

            ))}
        </div>
    </div>

}
export default Exercise ;