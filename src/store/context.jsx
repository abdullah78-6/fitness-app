import { createContext, useEffect, useState } from "react";

export const Helper=createContext();
export function Provides({children}){
    let [nav,setnav]=useState();
    let[pop,setpop]=useState(false);
    let [state,setstate]=useState("SIGN-UP");
    let[theme,settheme]=useState(false);
    let [data,setdata]=useState([]);
    let apikey=`9ecd020f54msh89362ba68ed284bp194f2djsn27870b9b046f`;
    
    let apiurl = `https://exercisedb.p.rapidapi.com/exercises`;

    


    
    
    useEffect(()=>{
    Api();
    },[]);
    async function Api(){
        console.log("fitness api is called ");
        try{
        const res= await fetch(apiurl,{
            method:"GET",
            headers:{
                'x-rapidapi-key':apikey,
                'x-rapidapi-host':"exercisedb.p.rapidapi.com",
                Accept:"application/json",
            }
            
        })
        const result=await res.json();
        
        console.log(result[0]);
        if(Array.isArray(result)){
            setdata(result);
        }
        else{
            console.log("unexpected api response",result);
        }
        
    }
    catch(err){
        console.log("the error is ",err);
    }
    finally{

    }
        
    }
    return (
        <Helper.Provider value={{nav,setnav,setpop,pop,state,setstate,theme,settheme,data,setdata}}>
            {children}
        </Helper.Provider>
    )
}