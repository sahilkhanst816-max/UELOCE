import React from 'react'
import { Route, Routes, useNavigate } from 'react-router'

import Home from './page/home'
import Contact from './page/Contact'
import FindStocklists from './page/FindStocklists'
import About from './page/About'
import FooterSection from './compnat/pata1/pataofanimesn/FooterSection'
const App = () => {

  return (<>
    <div className='w-full h-auto'>
    </div>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/findstocklists' element={<FindStocklists />} />
    </Routes>
    <FooterSection />
  </>
  )
}

export default App