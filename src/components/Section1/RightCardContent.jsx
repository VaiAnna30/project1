import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCardContent = (props) => {
  return (
    <div className='h-full absolute top-0 left-0 w-full p-6 flex flex-col justify-between'>
        <h2 className='bg-white text-2xl font-semibold rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
        <div >
            <p className='text-lg leading-normal text-white'>{props.intro}</p>
            <div className='flex justify-between'>
                <button className='bg-blue-300 text-gray-800 font-semibold px-8 py-2 rounded-full text-lg'>{props.tag}</button>
                <button className='bg-blue-300 text-white font-semibold px-3 py-2 rounded-full'><ArrowRight /></button>
            </div>
        </div>
    </div>
  )
}

export default RightCardContent