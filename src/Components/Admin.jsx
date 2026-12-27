import { useState } from "react"

export default function Admin() {
    const[admin,setAdmin]=useState(false)
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl hover:w-3xl ">
       <button className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer m-7" onClick={()=>setAdmin(!admin)}>{admin?" admin":" not admin"}</button>
        {admin &&<p className="border rounded-2xl p-5 bg-amber-400 text-amber-800 text-3xl cursor-pointer m-7">welcome to section admin</p>}
        
      
    </div>
  )
}
