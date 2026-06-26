import React, { useContext } from 'react'
import { GlobalContext } from './UseContext_Task'

const Card = () => {
    const {setCart,cart}=useContext(GlobalContext)
    console.log("Card page")
  return (
    <div className='w-[300px] h-[250px] border shadow-xl shadow-slate-500 rounded-[10px] relative  flex items-end'>
          <div className='w-[150px] h-[150px] bg-[red] rounded-full absolute left-[25%] -top-[20%]'></div>

          <div className='w-full h-[60%]  flex flex-col items-center'>
            <h2>Name</h2>
            <p className='p-2 text-center'>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
            <button onClick={()=>setCart(cart+1)} className=' border-4 rounded-lg p-2 bg-orange-300 border-green-400'>ADD TO Cart</button>
          </div>
      </div>
  )
}

export default Card