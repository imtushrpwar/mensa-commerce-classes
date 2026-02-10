import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <div>
      <footer className='footer_bg'>
        <div className='container'>
          <div className='row p-4'>
            <div className='col-md-4'>
              <div className='row'>
                <div className='col-12'>
                  <img src="https://mensaclasses.com/images/logo-mensa-white.png" alt="" />
                </div>
                <div className='col-12 mt-4'>
                  <h3>Quick Links</h3>
                </div>
                <div className='col-6'>
                  <ul >
                    <li className='mt-2'>
                      <NavLink style={{ textDecoration: "none", color: "white" }}>
                        Batch Schedule
                      </NavLink>
                    </li>
                    <li className='mt-2'>
                       <NavLink to="/students_corner" style={{ textDecoration: "none", color: "white" }}>
                         Student's Corner
                      </NavLink></li>
                    <li className='mt-2'>
                       <NavLink to="/courses" style={{ textDecoration: "none", color: "white" }}>
                        Courses
                      </NavLink></li>
                    <li className='mt-2'>
                       <NavLink style={{ textDecoration: "none", color: "white" }}>
                        Admission Form
                      </NavLink> </li>
                    <li className='mt-2'>
                       <NavLink to="/contact_us" style={{ textDecoration: "none", color: "white" }}>
                        Contact Us
                      </NavLink>  </li>
                  </ul>
                </div>
                <div className='col-6'>
                  <ul >
                    <li className='mt-2'>
                       <NavLink to="/" style={{ textDecoration: "none", color: "white" }}>
                        Home
                      </NavLink> </li>
                    <li className='mt-2'>
                       <NavLink to="/about_us" style={{ textDecoration: "none", color: "white" }}>
                        About Us
                      </NavLink> </li>
                    <li className='mt-2'>
                       <NavLink to="/time_table" style={{ textDecoration: "none", color: "white" }}>
                        Time Table
                      </NavLink> </li>
                    
                    <li className='mt-2'> 
                       <NavLink to="/testimonials" style={{ textDecoration: "none", color: "white" }}>
                        Testimonials
                      </NavLink> </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className='col-md-4'>

              <div className='row'>
                <div className='col-12'>
                  <h3>Head Office</h3>
                  <p>2nd Floor, Keshav Bhuvan, M.G.Road, Mulund(W), Mumbai - 400080.</p>
                  <p><i class="fa-solid fa-phone" style={{ color: "#FFD43B" }}></i> +91 98215 16121 / +91 85914 16619</p>
                  <p><i class="fa-regular fa-envelope" style={{ color: "#FFD43B" }}></i> mensaclasses@yahoo.co.in</p>
                </div>
                <div className='col-12 mt-3'>
                  <h3>Thane Branch</h3>
                  <p>2nd Floor, Shreeji Ashish, Lohar Ali Lane, Thane (West) - 400602.</p>
                  <p><i class="fa-solid fa-phone" style={{ color: "#FFD43B" }}></i> +91 96648 09390 / +91 85914 16619</p>
                  <p><i class="fa-regular fa-envelope" style={{ color: "#FFD43B" }}></i> mensacommerceclasses@gmail.com</p>
                </div>
              </div>

            </div>
            <div className='col-md-4'>
              <div className='row'>
                <div className='col-12'>
                  <h3>Courses</h3>

                  <ul>
                    <li className='mt-3'><a > F.Y.J.C</a></li>
                    <li className='mt-2'><a > S.Y.J.C</a></li>
                    <li className='mt-2'><a > CA (CAFC, CA Inter, CA Final)</a></li>
                    <li className='mt-2'><a > CS</a></li>

                  </ul>
                </div>
              </div>
            </div>
          </div>


        </div>
      </footer>
    </div>
  )
}
