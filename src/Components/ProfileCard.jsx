

export default function ProfileCard({name,image,info}) {
  return (
    <div className="flex flex-col items-center mx-auto max-w-6xl  w-fit p-7 border border-amber-300 rounded-3xl hover:w-3xl " >
        <h1 className="font-bold text-amber-800 text-2xl">{name}</h1>
        <img className="w-full h-100" src={image} />
        <p className="font-bold text-amber-800 text-2xl m-3" >{info}</p>
      
    </div>
  )
}
