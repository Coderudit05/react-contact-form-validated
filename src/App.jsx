import React from 'react'
import Navbar from './components/Navbar'
import ContactText from './components/ContactText'
import FormContainer from './components/FormContainer'

function App() {
  return (
    <div className='h-screen w-full '>
      <Navbar/>
      <ContactText/>
      <FormContainer/>

    </div>
  )
}

export default App
