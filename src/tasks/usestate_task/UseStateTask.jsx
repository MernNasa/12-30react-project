import React, { useState } from 'react'
import Card from './Card'

const UseStateTask = () => {
    const [users,setUsers]=useState(null)

    const fetchusers=async () => {
        const data= await fetch("https://api.github.com/users")
        const res=await data.json()
        setUsers(res)
    }
    console.log(users)
  return (
    <div>
        <button onClick={fetchusers}>Fetch Users</button>
        {
            users?.map((ele)=>{
                return(
                    <Card data={ele}/>
                )
            })
        }
        
    </div>
  )
}

export default UseStateTask