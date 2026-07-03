import React from 'react'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div>
        <div className='w-full h-[89vh] bg-gradient-to-r from-slate-200 to-gray-100
        flex items-center justify-center text-[80px]'>
            <p>
                Welcome to <span className='text-[85px] font-extrabold text-blue-900'>React</span> <span className='text-orange-500'>class</span>
            </p>
        </div>
    </div>
  )
}

export default Home