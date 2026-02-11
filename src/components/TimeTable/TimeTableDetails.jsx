import React from 'react'

export default function TimeTableDetails() {
    return (
        <div className='time-table-details-bg'>
            <div className='container mt-4 mb-4 pt-5 pb-5 '>
                <div className="row">
                    <div className="col-12 text-center">
                        <h1 className='display-4 '>Demo Lectures</h1>
                    </div>
                    <div className='col-md-12 table-responsive'>
                        <h5 className='mt-3 mb-3'>Demo Lecture Link</h5>
                        <table className='table table-bordered  table-lg table-primary '>
                            <thead>
                                <tr>
                                    <th>BK XI th (F.Y.J.C.)</th>
                                    <th>Maths XI th (F.Y.J.C.)</th>
                                    <th>BBK XII th (S.Y.J.C.)</th>
                                    <th>CA Foundation Accounts</th>
                                    <th>CA Inter Advanced Accounts</th>
                                </tr>
                            </thead>
                            <tbody >
                                <tr >
                                    <td><a className='link' href="https://www.youtube.com/watch?v=KkdyhMtDnwo">BK Demo lecture 1</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=3w8VxTxB5Jg">Matds Demo lecture 1</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=fqhBYH3LggM">MBK Demo lecture</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=QQj33O-zW6c&t=1424s">Accounts Demo lecture</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=HrQBWHUgPk0&t=3084s">Advanced Accounts Demo lecture</a></td>

                                </tr>
                                <tr >
                                    <td><a className='link' href="https://www.youtube.com/watch?v=KkdyhMtDnwo">BK Demo lecture 1</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=3w8VxTxB5Jg">Matds Demo lecture 1</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=fqhBYH3LggM">MBK Demo lecture</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=QQj33O-zW6c&t=1424s">Accounts Demo lecture</a></td>
                                    <td><a className='link' href="https://www.youtube.com/watch?v=HrQBWHUgPk0&t=3084s">Advanced Accounts Demo lecture</a></td>

                                </tr>


                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
