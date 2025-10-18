import React from 'react'
import FormLeftSide from './FormLeftSide'
import FormRightSide from './FormRightSide'



function FormContainer() {
  return (
    <div className='w-full h-[64%] flex justify-center items-center gap-4'>
      <FormLeftSide/>
      <FormRightSide/>
    </div>
  )
}

export default FormContainer
