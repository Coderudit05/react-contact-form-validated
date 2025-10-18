import React from 'react'
import customer_support_img from './customer_support_img.png';
function FormRightSide() {
  return (
    <div className='w-[35%] h-full bg-white flex items-center justify-center p-8'>
      <img 
        src={customer_support_img} 
        alt="24/7 Service" 
        className='w-full h-full object-cover'
      />
    </div>
  )
}

export default FormRightSide    