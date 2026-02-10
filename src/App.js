import React from 'react'

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import TimeTable from './pages/TImeTable'
import StudentsCorners from './pages/StudentsCorners'
import Testimonals from './pages/Testimonals'
import Courses from './pages/Courses'
import Contact from './pages/Contact'
import "./Style.css";
export default function App() {
  return (
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/about_us' element={<About />} />
          <Route path='/time_table' element={<TimeTable/>} />
          <Route path='/students_corner' element={<StudentsCorners/>} />
          <Route path='/testimonials' element={<Testimonals />} />
          <Route path='/courses' element= {<Courses /> } />
          <Route path='/contact_us' element= {<Contact /> } />

        </Routes>
        <Footer />

      </BrowserRouter>
  )
}
