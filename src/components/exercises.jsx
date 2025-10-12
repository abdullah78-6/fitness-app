import { useContext } from "react";
import { Helper } from "../store/context";
import Load from "./loading.jsx";
import {Link} from "react-router-dom";

function Exercise() {
  const { data, theme, loading, imagemap, err,setexercise } = useContext(Helper);

  return (
    
    <div className="mt-10">
      <h1 className="text-4xl text-center text-orange-600  tracking-wide">
        OUR EXERCISE PLAN
      </h1>

      <p
        className={`${
          theme ? "text-white" : "text-gray-800"
        } mt-5 uppercase text-center text-2xl max-w-4xl mx-auto leading-relaxed`}
      >
        a structured 4-week training program designed to improve your strength,
        endurance, flexibility, and overall fitness.
      </p>

      {loading && <Load />}
      {err && (
        <h1 className="mt-15 text-center text-3xl text-red-600">{err}</h1>
      )}

      <div className="flex  justify-center items-stretch flex-wrap gap-10 mt-10 w-auto ">
        {data.map((item) => (
          <div
            key={item.id}
            className={`flex flex-col justify-between w-80  rounded-2xl overflow-hidden shadow-xl transition-transform duration-300 hover:scale-[1.03] hover:shadow-2xl ${
              theme ? "bg-gray-900 text-white" : "bg-white text-gray-800"
            }`}
          >
            
            <img
              className="w-full h-56 object-cover"
              src={imagemap[item.name] || "/default.jpg"}
              alt={item.name}
            />

            
            <div className="p-5 flex flex-col gap-1">
              <h1 className="text-2xl font-semibold text-orange-600 capitalize">
                {item.name}
              </h1>
              <p className="text-2xl text-gray-700 uppercase tracking-wide">
                {item.bodyPart}
              </p>
              <p className="text-2xl text-gray-700">{item.target}</p>
              <p className="text-2xl text-gray-700 capitalize">
                {item.equipment}
              </p>
              {item.category && (
                <p className="text-2xl text-gray-700 capitalize">
                  {item.category}
                </p>
              )}
              <p
                className={`mt-2 text-sm ${
                  theme ? "text-gray-300" : "text-gray-700"
                } line-clamp-3`}
              >
                {item.description}
              </p>
            </div>

            
            <div className="p-5 pt-0">
              <Link  to="/suggestion" className="text-lg capitalize bg-orange-600 hover:bg-orange-700 transition-all duration-200 px-4 py-2 rounded-xl text-white font-semibold w-full" onClick={()=>setexercise(item.name)} >
                view details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
    
  );
  
}

export default Exercise;
