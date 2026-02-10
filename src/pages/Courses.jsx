import React from 'react'
import AllCourses from '../components/Courses/AllCourses.'
export default function Courses() {
  return (
    <div>
      <div className='container-fluid mb-4 mt-4'>
        <div className='row'>
          <div className="col-12 courses-bg text-center">
            <h1 className='display-4 mt-5'>Courses</h1>
          </div>

          < AllCourses />

        </div>
      </div>
    </div>
  )
}
