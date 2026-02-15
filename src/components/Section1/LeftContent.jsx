import React from 'react'
import ArrowLeft from "./ArrowLeft.jsx";
import MainLeft from "./MainLeft.jsx";
const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3'>
      <MainLeft/>
      <ArrowLeft/>
    </div>
  )
}

export default LeftContent