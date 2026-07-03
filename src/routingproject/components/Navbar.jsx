import React from 'react'
import { FaFingerprint } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Navbar = () => {
    

  return (
    <nav className='w-full h-[78px] flex justify-around '>
        <div className="w-[15%] h-full  flex items-center justify-center">
            <FaFingerprint size={50} color='orange'/>
        </div>
        <ul className=" w-[50%] h-full flex items-center justify-evenly capitalize">
            <li className="text-xl hover:underline cursor-pointer">
                <Link to={"/home"}>Home</Link>
            </li>
            <li className="text-xl hover:underline cursor-pointer">
                <Link to={"/about"}>About</Link>
            </li>
            <li className="text-xl hover:underline cursor-pointer">
                <Link to={"/contact"}>Contact</Link>
            </li>
            <li className="text-xl hover:underline cursor-pointer">
                <Link to={"/projects"}>Projects</Link>
            </li>
            <li className="text-xl hover:underline cursor-pointer">
                <Link to={"/resume"}>Resume</Link>
            </li>
        </ul>

        <div className="w-[15%] h-full  flex items-center justify-center">
            <button className='px-5 py-2 rounded-lg bg-gradient-to-r from-violet-700 to-cyan-400 text-white'>Login</button>
        </div>
    </nav>
  )
}

export default Navbar