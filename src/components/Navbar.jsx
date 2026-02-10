import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <div>
            <header>


                <div className="container-fluid bg-body-tertiary p-2 px-5">
                    <div className="row align-items-center ">

                        <div className="col-md-6 d-none d-md-flex align-items-center">
                            <ul className="list-unstyled d-flex gap-3 mb-0">
                                <li><i className="fa fa-facebook"></i></li>
                                <li><i className="fa fa-youtube"></i></li>
                                <li><i className="fa fa-whatsapp"></i></li>
                                <li><i className="fa fa-instagram"></i></li>
                                <li><i className="fa-solid fa-envelope"></i></li>
                            </ul>
                        </div>

                        <div className="col-md-6 d-flex justify-content-md-end align-items-center gap-3">
                            <button className="btn top_menu_btn">
                                Admission Form
                            </button>

                            <span className="h6 mb-0 d-none d-md-inline">
                                | Need help? <i className="fa fa-whatsapp"></i> +91 98215 16121
                            </span>
                        </div>

                    </div>
                </div>


                <div className='container'>
                    <div className='row'>
                        <div className='col-md-12 col-8'>
                            <nav className="navbar navbar-expand-lg ">
                                <div className="container-fluid">
                                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                                        <span className="navbar-toggler-icon"></span>
                                    </button>
                                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                            <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link" to="/">Home</NavLink>
                                            </li>
                                            <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link" to="/about_us">About Us</NavLink>

                                            </li> <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link" to="/time_table">Time Table</NavLink>
                                            </li> <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link" to="/students_corner">Student's Corner</NavLink>

                                            </li>
                                            <li className="nav-item ms-3 mt-2 d-none d-md-inline-block">
                                                <NavLink to="/">
                                                    <img src="https://mensaclasses.com/images/logo-mensa.png" alt="" />
                                                </NavLink>
                                            </li>
                                            <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link" to="/testimonials">Testimonials</NavLink>

                                            </li>

                                            <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link courses-btn text-white" to="/courses">Courses</NavLink>

                                            </li>
                                            <li className="nav-item ms-3 mt-3">
                                                <NavLink className="nav-link" to="/contact_us">Contact Us</NavLink>

                                            </li>
                                        </ul>

                                    </div>
                                </div>
                            </nav>
                        </div>

                        <div className='col-4 d-inline d-md-none'>
                            <img className='w-100 mt-3' src="https://mensaclasses.com/images/logo-mensa.png" alt="" />

                        </div>
                    </div>
                </div >
            </header >

        </div >
    )
}