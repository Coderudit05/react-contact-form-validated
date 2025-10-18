import React from 'react'
import { IoLogoApple } from "react-icons/io";


function Navbar() {
  return (

    <div className='w-full h-[8%] flex items-center justify-between'>
      <div className=' text-white p-2 ml-4 rounded-md cursor-pointer'>
        <IoLogoApple className='text-4xl text-amber-900' />
      </div>
      
      {/* add the style on ul */}
      <ul className='flex items-center justify-between gap-4 px-6 font-bold  '>
        <li className='cursor-pointer'>Home</li>
        <li className='cursor-pointer'>About</li>
        <li className='cursor-pointer'>Contact Us</li>
        <li className='cursor-pointer'>Login</li>
        <li className='cursor-pointer'>Signup</li>
      </ul>
    </div>
  )
}

export default Navbar
