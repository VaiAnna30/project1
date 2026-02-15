import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between px-16 py-6 text-xs'>
        <h4 className='bg-black text-white px-6 py-2 rounded-full uppercase' >Target Audience</h4>
        <button className='bg-gray-500 text-white px-6 py-2 uppercase rounded-full'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar