import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import Layout from './components/Layout'

const RoutingProject = () => {
    const routes=createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {
                    path:"/home",
                    element:<Home/>
                },
                {
                    path:"/about",
                    element:<About/>
                },
                {
                    path:"/contact",
                    element:<Contact/>
                },
                {
                    path:"/resume",
                    element:<Resume/>
                },
                {
                    path:"/projects",
                    element:<Projects/>
                }
            ]
        },
        
    ])
  return <RouterProvider router={routes}/>
}

export default RoutingProject