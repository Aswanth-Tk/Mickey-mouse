import React from 'react'
import Layout from './components/Layout'
import { Route, Routes } from 'react-router-dom'
import Chat from './components/chat/Chat'
// import InteractiveVideo from './components/InteractiveVideo'

const App = () => {
  return (
    <div className='body'>
      <Routes>
      <Route path='/' element={<Layout />} />
      {/* <Route path='/interactive-video' element={<InteractiveVideo />}/> */}
      </Routes>
      
    </div>
  )
}

export default App