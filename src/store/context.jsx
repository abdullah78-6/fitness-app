import { createContext, useEffect, useState } from "react";
import threefoursitups from "../assets/threefoursitups.jpg";
import sidebend from "../assets/sidebend.jpg";
import airbike from "../assets/airbike.jpg";
import alternateheeltoucher from "../assets/alternateheeltoucher.jpg";
import alternatelateralpulldown from "../assets/alternatelateralpulldown.jpg";
import assistedchestdip from "../assets/assistedchestdip.jpg";
import assistedhangingkneeraise from "../assets/assistedhangingkneeraise.jpg";
import assistedhangingkneeraisewiththrowdown from "../assets/assistedhangingkneeraisewiththrowdown.jpg";
import assistedlyinglegraisewithlateralthrowdown from "../assets/assistedlyinglegraisewithlateralthrowdown.jpg";
import assistedlyinglegraisewiththrowdown from "../assets/assistedlyinglegraisewiththrowdown.jpg";

export const Helper=createContext();
export function Provides({children}){
    let [nav,setnav]=useState();
    let[pop,setpop]=useState(false);
    let [state,setstate]=useState("SIGN-UP");
    let[theme,settheme]=useState(false);
    let [data,setdata]=useState([]);
    let [loading,setloading]=useState(false);
    let apikey=`9ecd020f54msh89362ba68ed284bp194f2djsn27870b9b046f`;
    let [err,seterr]=useState();
    
    let apiurl = `https://exercisedb.p.rapidapi.com/exercises`;
    // const imagemap=[
    //     {
    //       "3/4 sit-up":require("fitness-app\src\assets\threefoursitups.jpg"),
    //         "45° side bend":require("fitness-app\src\assets\sidebend.jpg"),
    //         "air bike":require("fitness-app\src\assets\airbike.jpg"),
    //         "alternate heel touchers":require("fitness-app\src\assets\alternateheeltoucher.jpg"),
    //         "alternate lateral pulldown":require("fitness-app\src\assets\alternatelateralpulldown.jpg"),
    //         "assisted chest dip (kneeling)":require("fitness-app\src\assets\assistedchestdip.jpg"),
    //         "assisted hanging knee raise with throw down":require("fitness-app\src\assets\assistedhangingkneeraisewiththrowdown.jpg"),
    //         "assisted hanging knee raise":require("fitness-app\src\assets\assistedhangingkneeraise.jpg"),
    //         "assisted lying leg raise with lateral throw down":require("fitness-app\src\assets\assistedlyinglegraisewithlateralthrowdown.jpg"),
    //         "assisted lying leg raise with throw down":require("fitness-app\src\assets\assistedlyinglegraisewiththrowdown.jpg"),

    //     }
    // ]
    const imagemap = {
  "3/4 sit-up": threefoursitups,
  "45° side bend": sidebend,
  "air bike": airbike,
  "alternate heel touchers": alternateheeltoucher,
  "alternate lateral pulldown": alternatelateralpulldown,
  "assisted chest dip (kneeling)": assistedchestdip,
  "assisted hanging knee raise": assistedhangingkneeraise,
  "assisted hanging knee raise with throw down": assistedhangingkneeraisewiththrowdown,
  "assisted lying leg raise with lateral throw down": assistedlyinglegraisewithlateralthrowdown,
  "assisted lying leg raise with throw down": assistedlyinglegraisewiththrowdown,
};

    


    
    
    useEffect(()=>{
    Api();
    },[]);
    async function Api(){
        console.log("fitness api is called ");
        setloading(true);  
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
        seterr("CHECK YOUR NETWORK CONNECTION ");
    }
    finally{
        setloading(false);

    }
        
    }
    return (
        <Helper.Provider value={{nav,setnav,setpop,pop,state,setstate,theme,settheme,data,setdata,loading,imagemap,err}}>
            {children}
        </Helper.Provider>
    )
}