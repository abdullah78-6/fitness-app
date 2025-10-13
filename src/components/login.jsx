import { useContext } from "react"
import { Helper } from "../store/context"
function Login(){
    const {state,setstate,setpop}=useContext(Helper);
    return <div className="flex inset-0 mt-10 justify-center items-center fixed">
        <div className="w-70 md:w-120 lg:w-120 xl:w-120 p-4 rounded-4xl text-white  bg-gray-800 shadow-lg">
            <div>
                <div className="flex justify-between items-center">
        <h1 className="text-4xl text-white">{state}</h1>
        <h1 className=" text-end text-4xl text-red-600 cursor-pointer" onClick={()=>setpop(false)} >✕</h1>
        </div>
        </div>
        <form>
            
            <div className="flex justify-center items-center flex-col gap-5">
                {state==="SIGN-UP"?<input type="text" placeholder="ENTER-NAME" className="rounded-4xl border-2 p-3 mt-5 md:mt-0 lg:mt-0 xl:mt-0" required/>:<></>}
                <input type="email"placeholder="ENTER EMAIL" className="rounded-4xl border-2 p-3" required/>
            <input type="password"placeholder="ENTER-PASSWORD" className="rounded-4xl border-2 p-3" required/>
            <div>
                <h1>ACCEPT OUR TERMS AND CONDETIONS </h1>
            <input className="w-5 h-5  " type="checkbox" required/>

            </div>
            <div>
            <button className="bg-orange-600 text-white  p-1 md:p-3 xl:p-3 lg:p-3  rounded-4xl">{state==="SIGN-UP"?"CREATE AN ACCOUNT ":"LOGIN"}</button> 
            {state==="SIGN-UP"?<p>ALREADY HAVE AN ACCOUNT<button onClick={()=>setstate("LOGIN")} className="bg-orange-600 text-white  p-3 ml-2  rounded-4xl">CLICK HERE</button> </p>:<p>NOT HAVE AN ACCOUNT <button  onClick={()=>setstate("SIGN-UP")} className="bg-orange-600 text-white  p-2 xl:p-3 md:p-3 lg:p-3  rounded-4xl">CLICK-HERE</button></p>}               
            </div>
            </div>
        </form>
        </div>

    </div>

}
export default Login 