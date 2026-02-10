import React from 'react'

export default function Slider() {
    return (
        <div className='slider-bg-color mt-3'>
            <div className='container-fluid p-4'>
                <div className='row'>
                    <div className="col-3 d-none d-md-inline ">
                        <img src="https://mensaclasses.com/images/33-years.png" width={"100%"} alt="" />
                    </div>
                    <div className="col-md-9 md-mt-2 sm-w-100 ">
                        <div id="carouselExample" className="carousel slide ">
                            <div className="carousel-inner">
                                <div className="carousel-item active  ">
                                    <img src="https://mensaclasses.com/images/slider/slider-22.jpg" className="d-block w-100"  alt="..." />
                                </div>
                                <div className="carousel-item">
                                    <img src="https://mensaclasses.com/images/slider/slider-15.jpg" className="d-block w-100" alt="..." />
                                </div>
                                <div className="carousel-item">
                                    <img src="https://mensaclasses.com/images/slider/slider-21.jpg" className="d-block w-100" alt="..." />
                                </div>
                            </div>
                            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Previous</span>
                            </button>
                            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                <span className="visually-hidden">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
