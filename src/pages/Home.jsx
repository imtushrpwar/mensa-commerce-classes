import React from 'react'
import Slider from '../components/Home/Slider'
import About from '../components/Home/About'
import Courses from '../components/Home/Courses'
import WhyChoose from '../components/Home/WhyChoose'

export default function Home() {
  return (
    <div>
      <Slider />
      <About />
      <Courses />
      <WhyChoose />
    </div>
  )
}
