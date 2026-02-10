import React from 'react'

export default function About() {
  return (
    <div>
      <div className='container-fluid mb-4 mt-4'>
        <div className="row">
          <div className="col-12 about-us-bg text-center">
            <h1 className='display-4 mt-5'>About Us</h1>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mt-3">
            <img src="https://mensaclasses.com/images/about-1.jpg" className='rounded-4' style={{width:"100%"}} alt="" />
          </div>
          <div className="col-md-6 mt-4 ">
            <h1 className='mb-4 display-3'>Professionals Makes Professionals</h1>
            <p>Mensa Commerce Classes was established in 1994 by two professionals, Prof. Narayan S. Iyer, a Chartered Accountant and Prof. Shiva Muthuswamy, a Cost Accountant</p>
            <p>Mensa Commerce Classes is a leading coaching institution EXCLUSIVELY catering to the needs of COMMERCE STUDENTS only. It has churned out thousands of students who are today having successful careers.Our objective is not only to provide conceptual exam oriented coaching but also to develop skills among our student fraternity to enhance their employability/ entrepreneurial traits.</p>
          </div>

        </div>

        <div className="row">
          <div className="col-md-6 mt-3 p-3">
            <h1 className='mb-4 display-3'>Our Vision</h1>
            <p>Our objective is not only to provide conceptual exam oriented training but also to focus on overall development of our students to enhance their competitive traits.</p>
            <p>
We have been doing the same for almost three decades. We are glad & honoured to say that Mensa has stood the test of time.</p>
          </div>
          <div className="col-md-6">
            <img src="https://mensaclasses.com/images/about.jpg" className='rounded-4' style={{width: "100%"}} alt="" />
          </div>
        </div>

      </div>
    </div>
  )
}
