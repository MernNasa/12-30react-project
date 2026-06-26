import React from 'react'

const Card = ({data}) => {
    
  return (
    <div>
        <img src={data.avatar_url} alt="" />
        <h2>{data.login}</h2>
    </div>
  )
}

export default Card