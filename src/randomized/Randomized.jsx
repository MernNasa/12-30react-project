import React, { useState } from 'react'

const Randomized = () => {

    const characters=['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']

    const [char,setChar]=useState("💞");
    const [count,setCount]=useState(0)
    const changeChar=()=>{
       for(let i=0;i<characters.length;i++){
            setTimeout(()=>{
                setChar(characters[i].toUpperCase())
            },100*i)
       }
       setTimeout(()=>{
        setChar(characters[Math.floor(Math.random() * 26)].toUpperCase())
       },100*characters.length+5)
    }
    const reset=()=>{
        setChar("💞")
    }
  return (
    <div className='w-full h-screen flex items-center justify-center flex-col gap-[100px]'>

        <div className='w-[300px] h-[300px] rounded-full flex items-center justify-center text-[100px] bg-slate-200 shadow-lg shadow-slate-600'>
            {
                count
            }
        </div>
        <div>
            {/* <button className='border-2 p-3 rounded-lg bg-blue-300  font-bold hover:bg-blue-800 hover:text-white transition-all delay-150'
             onClick={changeChar}>Get Target Head</button>
             <button className='border-2 p-3 rounded-lg bg-blue-300  font-bold hover:bg-blue-800 hover:text-white transition-all delay-150'
             onClick={reset}>Rest</button> */}
             <button className='border-2 p-3 rounded-lg bg-blue-300  font-bold hover:bg-blue-800 hover:text-white transition-all delay-150'
             onClick={()=>setCount(count-1)} disabled={count<=0}>prev</button>
             <button className='border-2 p-3 rounded-lg bg-blue-300  font-bold hover:bg-blue-800 hover:text-white transition-all delay-150'
             onClick={()=>setCount(count+1)} disabled={count>=6}>Next</button>
        </div>
    </div>
  )
}

export default Randomized