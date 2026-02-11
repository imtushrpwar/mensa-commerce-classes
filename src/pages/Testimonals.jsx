import React from 'react'

export default function Testimonals() {
  return (
    <div>
      <div className='container-fluid mb-4 mt-4'>
        <div className='row'>
          <div className="col-12 testimonals-bg text-center">
            <h1 className='display-4 mt-5'>Testimonials</h1>
          </div>


        </div>

        <div className="row p-5 " style={{ backgroundColor: "#e3f3ff" }}>

          <div className='col-12 text-center mb-5 '>
            <h3 className='display-5'>Video Testimonials</h3>
          </div>
          <div className="col-md-3">
            <div className="video-item">
              <iframe
                width="100%"
                height="200"
                  title="Video Testimonial 1"
                src="https://www.youtube.com/embed/zFKmvaCl2u4"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="col-md-3">
            <div className="video-item">
              <iframe
                width="100%"
                height="200"
                  title="Video Testimonial 2"
                src="https://www.youtube.com/embed/dU-92wDtO94"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="col-md-3">
            <div className="video-item">
              <iframe
                width="100%"
                height="200"
                  title="Video Testimonial 3"
                src="https://www.youtube.com/embed/UyIqk9JbanQ"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="col-md-3">
            <div className="video-item">
              <iframe
                width="100%"
                height="200"
                  title="Video Testimonial 4"
                src="https://www.youtube.com/embed/u4ZZwrrhKoA"
              ></iframe>
            </div>
          </div>

          <div className='col-12 text-center'>
            <a className='btn view-btn mt-5' href="/testimonials">View all Testimonals</a>
          </div>

        </div>



      </div>

      <div className="container ">
        <div className="row ">
          <div className="col-12">
            <h2 className='display-5 text-center mt-5 mb-5'>What People Say</h2>
          </div>

          <div className='col-12 ' style={{ marginBottom: "100px" }}>

            <div className="row">

              <div className="col-md-6 mt-2">
                <div className="row align-items-stretch">
                  <div className="col-12 d-flex justify-content-center text-center">
                    <div className='quotes h4 pt-2'><i className='fa fa-quote-right'></i></div>
                  </div>

                  <div className='col-12' style={{ marginTop: "-55px" }}>
                    <div className="card testimonal-card h-100 mt-4 text-center border-0 shadow rounded-4 ">

                      <div className='card-body '>
                        <p className='h6  mb-3 p-3'>

                          I decided to choose commerce since I want to pursue CA. I got to know about mensa
                          from the ex-students, from their feedback, I joined mensa. This was not at all a bad decision as teachers here are very well-qualified and friendly. We enjoy detail explanation of every concept with personal attention on students. </p>

                      </div>


                    </div>
                  </div>

                  <div className="col-12 d-flex justify-content-center">
                    <div className="testimonial-user text-center">
                      <img
                        className="testimonials-pic"
                        src="https://mensaclasses.com/images/testimonials/profile.png"
                        alt=""
                      />
                      <div className="testimonal-name">
                        <h5 className="mb-0">Kalp Lodariya</h5>
                        <small>CAFC May 2023</small>
                      </div>
                    </div>
                  </div>

                </div>
              </div>


              <div className="col-md-6 mt-2 ">
                <div className="row">
                  <div className="col-12 d-flex justify-content-center text-center">
                    <div className='quotes h4 pt-2'><i className='fa fa-quote-right'></i></div>
                  </div>

                  <div className='col-12' style={{ marginTop: "-55px" }}>
                    <div className="card h-100  testimonal-card card-body mt-4 text-center border-0 shadow rounded-4 ">

                      <div className='card-body '>
                        <p className='h6'>Personalised attention was the key thing that made me remain with mensa for 5 years. Also the commitment to time and punctuality in completing the portion ensured that I was left with enough time for self study. Looking back I think it was my best decision to join and continue at Mensa.</p>

                      </div>


                    </div>
                  </div>

                  <div className="col-12 d-flex justify-content-center">
                    <div className="testimonial-user text-center">
                      <img
                        className="testimonials-pic"
                        src="https://mensaclasses.com/images/testimonials/Krina-Shah.jpg"
                        alt=""
                      />
                      <div className="testimonal-name">
                        <h5 className="mb-0">Snehal Toraskar</h5>
                        <small>(CA-Inter Nov 2020)</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>




          </div>

        </div>
      </div>
    </div>
  )
}
