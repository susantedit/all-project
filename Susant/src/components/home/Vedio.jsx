import React from 'react'
import bgvedio from "../../assets/ImagesAndVedio/bgvedio.mp4"
const Vedio = () => {
  return (
    <div className='h-full w-full'>
      <video src={bgvedio} autoPlay loop muted className='h-full w-full object-cover'/>
    </div>
  )
}

export default Vedio
