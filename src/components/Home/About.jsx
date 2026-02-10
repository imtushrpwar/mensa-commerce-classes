import React from 'react'

export default function About() {
  return (
    <div>
      <div className="about-area">
        <div className="container">
          <div className="row">
            <div className="col-md-7 mt-md-2 ">
              <h1 className='display-4 mt-5 mb-3'>We create Professionals with Strong conceptual clarity.</h1>
              <p>Our objective is not only to provide conceptual exam oriented coaching but also to develop skills among our student fraternity to enhance their employability / entrepreneurial traits</p>
            </div>
          </div>
        </div>
      </div>

      <div className='about-counter'>
        <div className='container '>
          <div className="row ">
            <div className="col-md-4 mt-3 ">
              <div className="card  h-100 card-bg-1  card-body mt-4 text-center border-0 shadow rounded-4 ">
                <i className='fa fa-user display-6 mt-5'></i>
                <h1 className='mt-3'>33+</h1>
                <h1 className='h3 mt-3'>Years of Experience</h1>
              </div>
            </div>

            <div className="col-md-4 mt-3 ">
              <div className="card h-100 card-bg-2 card-body  mt-4  text-center border-0 shadow rounded-4 ">
                <i className='fa fa-user display-6 mt-5'></i>
                <h1 className='mt-3'>50000 +</h1>
                <h1 className='h3 mt-3 '>Students Enlightened</h1>
              </div>
            </div>

            <div className="col-md-4 mt-3 ">
              <div className="card h-100 card-bg-3 card-body  mt-4 text-center border-0 shadow rounded-4 ">
                <i className='fa fa-user display-6 mt-5'></i>
                <h1 className='mt-3'>166</h1>
                <h1 className='h3 mt-3 '>All India ranks in professional levels</h1>
              </div>
            </div>
          </div>
         
        </div>
      </div>
    </div>
  )
}
