import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from 'axios'

const Home = () => {
  const [products,setProducts]=useState(null)
  const fetchData=async () => {
    const {data}=await axios.get("https://fakestoreapi.com/products")
    setProducts(data)
  }
  useEffect(()=>{
      fetchData()
  },[])
  console.log("home page")
  return (
    <div className='w-full h-[89vh] flex flex-wrap gap-[100px] justify-around pt-[100px]'>
      
      {
        !products ? <h1>Loading......</h1>: products.map((ele)=>{
          return <Card/>
        })
      }
    </div>
  )
}

export default Home