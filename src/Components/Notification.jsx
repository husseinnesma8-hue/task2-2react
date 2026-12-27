import { useState } from "react"

export default function Notification() {
    const[count ,setCount]=useState(0)
    const[show ,setShow]=useState(true)
    
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl m-5  w-fit p-7 border border-amber-300 rounded-3xl hover:w-3xl  " >
         <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer" onClick={()=>setCount(count+1)}>button</button> 
        <p className="font-bold text-amber-800 text-2xl m-3">Notifications :{count}</p>
        {show? <p> Numbers of Notification is:{count} </p> :null}
         <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer"  onClick={()=>{setCount(count+1);setShow(!show)}} > {show?"show notification":"hide notification"}</button>
        
    </div>
  )
}

