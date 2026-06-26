import React, { useContext } from 'react'
import { IoMdCart } from "react-icons/io";
import { FaRegCircleUser } from "react-icons/fa6";
import { GlobalContext } from './UseContext_Task';
const Navbar = () => {
    const {cart}=useContext(GlobalContext)
   
    const navlist=["home","about","help","project","login"]

    console.log("navbar")
  return (
    <nav className='w-full h-[78px]  flex justify-between shadow-xl'>

            <div className='w-[15%] h-full flex justify-center items-center'>
                Logo
            </div>

            <div className='w-[60%] h-full flex items-center justify-around'>

               <ul className='w-[70%] h-full  flex  items-center justify-around'>

                    {
                        navlist.map((ele)=>{
                            return <li className='p-3 capitalize rounded-lg cursor-pointer hover:shadow-xl'>{ele}</li>
                        })
                    }

               </ul>
               <span className='relative'>
                <IoMdCart size={25} color='red' />
                    <span className='absolute top-[-80%] left-[30%] font-mono'>{cart}</span>
               </span>
               <span>
                    <FaRegCircleUser size={25} color='blue' />
               </span>
            </div>
    </nav>
  )
}

export default Navbar