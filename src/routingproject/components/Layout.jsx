import React from 'react'
import Navbar from './Navbar'
import Home from '../pages/Home'
import About from '../pages/About'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <Navbar/>
        <div>
            <Outlet/>
        </div>
    </div>
  )
}

export default Layout