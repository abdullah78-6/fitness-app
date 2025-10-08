import { createContext, useEffect, useState } from "react";

export const Helper=createContext();
export function Provides({children}){
    let [nav,setnav]=useState();
    let[pop,setpop]=useState(false);
    let [state,setstate]=useState("SIGN-UP");
    useEffect(()=>{
    Api();
    },[]);
    async function Api(){
        console.log("api is calleds");
    }
    return (
        <Helper.Provider value={{nav,setnav,setpop,pop,state,setstate}}>
            {children}
        </Helper.Provider>
    )
}