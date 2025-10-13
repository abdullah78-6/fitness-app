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
    let[exercise,setexercise]=useState("");
    let [category,setcategory]=useState("all");
    let [eqip,setequip]=useState();
    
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
const names=[
    {
        name:"body weight",
},
      {
         name:"cable",
      },
      {
        name:"assisted",
      },
      {
        name:"leverage machine"
      },
    ]
const description={
     "3/4 sit-up":"A 3/4 sit-up is a core exercise where you lift your upper body to about three-quarters of the way to a full sitting position, engaging the abdominal muscles without fully sitting up. It reduces strain on the lower back compared to a full sit-up while still effectively strengthening the abs." ,
  "45° side bend": "The 45-degree side bend is an exercise that targets the oblique muscles along the sides of your abdomen. It involves bending your torso sideways to about a 45-degree angle and returning to the upright position, either with or without weights.",
  "air bike": "The air bike (or bicycle crunch) is a core exercise where you lie on your back and pedal your legs in the air while alternately touching your elbows to the opposite knees. It effectively engages the rectus abdominis and oblique muscles through twisting and pedaling motions.",
  "alternate heel touchers": "The alternate heel toucher is an abdominal exercise performed while lying on your back with knees bent and feet flat on the floor. You alternately reach side to side to touch each heel, engaging the oblique muscles throughout the movement.",
  "alternate lateral pulldown": "The alternate lateral pulldown is a strength exercise performed on a lat pulldown machine where you pull the bar down to one side at a time, alternating arms. It primarily targets the latissimus dorsi, biceps, and shoulders, improving upper-body strength and muscle balance.",
  "assisted chest dip (kneeling)":"The assisted chest dip is an upper-body exercise performed on an assisted dip machine, where counterbalance weight helps you lift your body. You lower your torso by bending your elbows and leaning slightly forward to target the chest, triceps, and shoulders." ,
  "assisted hanging knee raise": "The assisted hanging knee raise is a core exercise performed on an assisted pull-up or dip machine, where support helps you lift your knees toward your chest while hanging. It mainly targets the lower abdominals and hip flexors.",
  "assisted hanging knee raise with throw down": "This exercise is a variation of the assisted hanging knee raise. While supported, you lift your knees toward your chest and then forcefully extend them downward in a controlled “throw down” motion. It targets the lower abs, hip flexors, and adds an explosive element for more core engagement.",
  "assisted lying leg raise with lateral throw down":"This exercise is performed lying on your back with support, where you raise your legs and move them slightly to the sides (laterally) instead of straight up. It targets the lower abs, hip flexors, and obliques.",
  "assisted lying leg raise with throw down": "Assisted Lying Leg Raise with Throw Down:This exercise is performed lying on your back with support, where you raise your legs toward the ceiling and then forcefully lower them in a controlled “throw down” motion. It primarily targets the lower abdominals and hip flexors, adding an explosive element.",

}



const videolinks={
     "3/4 sit-up":"https://www.youtube.com/watch?v=zoL7eingzkQ" ,
  "45° side bend": "https://www.youtube.com/watch?v=V-k27645MTs",
  "air bike": "https://www.youtube.com/watch?v=i6mPCVUrtNk",
  "alternate heel touchers": "https://www.youtube.com/watch?v=J9eSDQh3P1o",
  "alternate lateral pulldown": "http://www.youtube.com/watch?v=_HkkvIIkyKo",
  "assisted chest dip (kneeling)":"http://www.youtube.com/watch?v=vY4OcPFuoSg" ,
  "assisted hanging knee raise": "https://www.youtube.com/watch?v=F3-vRC8f5IY",
  "assisted hanging knee raise with throw down": "https://aspira-fitness.com/discover/exercises/exercise/78748d92-0612-462d-9c1f-faa8b2c8e41e",
  "assisted lying leg raise with lateral throw down":"http://www.youtube.com/watch?v=Nf8G1p9yb-k",
  "assisted lying leg raise with throw down": "http://www.youtube.com/watch?v=5uIjIX0xD1A",

}


    


    
    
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
        <Helper.Provider value={{nav,setnav,setpop,pop,state,setstate,theme,settheme,data,setdata,loading,imagemap,err,setexercise,exercise,description,videolinks,category,setcategory,names}}>
            {children}
        </Helper.Provider>
    )
}