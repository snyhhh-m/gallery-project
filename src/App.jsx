import React , {useEffect, useState, useSyncExternalStore} from 'react'
import axios from 'axios'

const app = () => {

  const [userdata, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getdata = async ()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setUserData(response.data)
  }

  useEffect(()=>{
      getdata()
    },[index])

  let printUserData = <h1 className="text-grey-500 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading....</h1>

  if(userdata.length > 0){
    printUserData = userdata.map(function(elem , idx){
      return <a href={elem.url} target="_blank" >
        <div key={idx} className="flex flex-col gap-2 bg-gray-800 p-2 rounded">
        <div className="h-60 w-65 overflow-hidden rounded" > 
        <img className="h-full w-full object-cover" src={elem.download_url} alt="" />
      </div>
       <h1 className="font-bold">{elem.author}</h1>
      </div>
      </a>
    })
  }

  return (
    <div className="bg-black text-white overflow-auto h-screen p-4 w-screen">
  
      <div className="flex flex-wrap gap-4 mt-10">
        {printUserData}
      </div>
      <div className="flex justify-center gap-6 ite-center p-4 ">
        <button 
        onClick={()=>{
           if(index>1)
             setUserData([])
             setIndex(index-1)
         }}
        className="bg-amber-500 text-black cursor-pointer active:scale-95 text-xs px-4 py-2 font-semibold rounded">
          Prev
          </button>

          <h3>Page{index}</h3>

        <button 
        onClick={()=>{
          setUserData([])
           setIndex(index=1)
         }}
        className="bg-amber-500 text-black cursor-pointer active:scale-95 text-xs px-4 py-2 font-semibold rounded">
          Next
          </button>

      </div>
      
    </div>
  )
}

export default app
