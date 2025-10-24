import React, { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import CaseStudy from './pages/CaseStudy'
import DataServices from './pages/DataServices'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import Enquire from './pages/Enquire'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Sales from './Components/Sales'
import Healthtech from './Components/Healthtech'


const App = () => {
  const location = useLocation();

  useEffect(() => {
    // If URL has a hash (e.g., /#about), scroll to that element smoothly
    const hash = location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    // Otherwise scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.hash]);
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <div className="mt-[75px]">
        <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/casestudy' element={<CaseStudy />} />
        <Route path='/dataservices' element={<DataServices />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/enquire' element={<Enquire />} />
        <Route path='/sales' element={<Sales />} />
        <Route path='/edtech' element={<Healthtech />} />
        <Route path='/finance' element={<Healthtech />} />
        <Route path='/martech' element={<Healthtech />} />
        <Route path='/humanresource' element={<Healthtech />} />
        <Route path='/inventrymanufacturing' element={<Healthtech />} />

        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
