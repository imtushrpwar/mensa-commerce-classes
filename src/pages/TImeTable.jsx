import React from 'react'
import Courses from '../components/TimeTable/Courses'
import TimeTableDetails from '../components/TimeTable/TimeTableDetails'

export default function TImeTable() {
  return (
    <div>
      <div className='container-fluid mb-4 mt-4'>
        <div className="row">
          <div className="col-12 time-table-bg text-center">
            <h1 className='display-4 mt-5'>Time Table</h1>
          </div>
        </div>
         <Courses />
      </div>
       <TimeTableDetails />
    </div>
  )
}
