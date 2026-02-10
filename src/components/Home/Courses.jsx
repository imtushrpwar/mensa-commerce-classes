import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Courses() {
    return (
        <div>
            <div className='courses-area'>
                <div className="container-fuild">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h1 className='display-2 mt-5'>Courses</h1>
                            <p className='mt-3'>Pendrive Lectures for all Courses are also available. For more details contact office</p>

                            <NavLink to="/courses">
                                <button className='btn top_menu_btn mb-3 mt-3'>View All Online Courses</button>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </div>

            <div className='about-counter mt-3'>
                <div className='container '>
                    <div className="row ">
                        <div className="col-md-4 mt-3 ">
                            <div className="card  h-100 card-bg-1  card-body mt-4 text-center border-0 shadow rounded-4 ">

                                <div className='card-header border-0 bg-transparent'>
                                    <img src="https://mensaclasses.com/images/courses/graduate.png" alt="" style={{ height: "70px", width: "100px" }} />

                                </div>

                                <div className='card-body'>
                                    <h1 className='mt-3'>Jinor College</h1>
                                    <h1 className='h3 mt-3'>XI,XII</h1>
                                    <button className='btn top_menu_btn mb-3 mt-3'>Know more</button>

                                </div>


                            </div>
                        </div>

                        <div className="col-md-4 mt-3 ">
                            <div className="card  h-100 card-bg-1  card-body mt-4 text-center border-0 shadow rounded-4 ">

                                <div className='card-header border-0 bg-transparent'>
                                    <img src="https://mensaclasses.com/images/courses/CA.png" alt="" style={{ height: "70px", width: "100px" }} />

                                </div>

                                <div className='card-body'>
                                    <h1 className='mt-3'>CA</h1>
                                    <h1 className='h3 mt-3'>Chartered Accountant</h1>
                                    <button className='btn top_menu_btn mb-3 mt-3'>Know more</button>

                                </div>


                            </div>
                        </div>

                        <div className="col-md-4 mt-3 ">
                            <div className="card  h-100 card-bg-1  card-body mt-4 text-center border-0 shadow rounded-4 ">

                                <div className='card-header border-0 bg-transparent'>
                                    <img src="https://mensaclasses.com/images/courses/cs.png" alt="" style={{ height: "70px", width: "100px" }} />

                                </div>

                                <div className='card-body'>
                                    <h1 className='mt-3'>Company Secretary</h1>
                                    <button className='btn top_menu_btn mb-3 mt-3'>Know more</button>

                                </div>


                            </div>
                        </div>

                        <div className="col-md-4 mt-3 ">
                            <div className="card  h-100 card-bg-1  card-body mt-4 text-center border-0 shadow rounded-4 ">

                                <div className='card-header border-0 bg-transparent'>
                                    <img src="https://mensaclasses.com/images/courses/MAH.png" alt="" style={{ height: "70px", width: "100px" }} />

                                </div>

                                <div className='card-body'>
                                    <h1 className='mt-3'>MAH</h1>
                                    <h1 className='h3 mt-3'>CET BBA/ BMS, BBA Batch</h1>
                                    <button className='btn top_menu_btn mb-3 mt-3'>Know more</button>

                                </div>


                            </div>
                        </div>

                        <div className="col-md-4 mt-3 ">
                            <div className="card  h-100 card-bg-1  card-body mt-4 text-center border-0 shadow rounded-4 ">

                                <div className='card-header border-0 bg-transparent'>
                                    <img src="https://mensaclasses.com/images/courses/MHT.png" alt="" style={{ height: "70px", width: "100px" }} />

                                </div>

                                <div className='card-body'>
                                    <h1 className='mt-3'>MHT</h1>
                                    <h1 className='h3 mt-3'>CET Law Batch</h1>
                                    <button className='btn top_menu_btn mb-3 mt-3'>Know more</button>

                                </div>


                            </div>
                        </div>



                    </div>

                </div>
            </div>
        </div>
    )
}
