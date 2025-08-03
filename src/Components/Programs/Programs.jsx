import React from 'react'
import './Programs.css'
import program1 from '../../../edusity_assets/program-1.png'
import program2 from '../../../edusity_assets/program-2.png'
import program3 from '../../../edusity_assets/program-3.png'
import programicon1 from '../../../edusity_assets/program-icon-1.png'
import programicon2 from '../../../edusity_assets/program-icon-2.png'
import programicon3 from '../../../edusity_assets/program-icon-3.png'

const Programs = () => {
  return (
    <div className='programs'>
        <div className="program">
            <img src={program1} alt="" />
            <div className="caption">
                <img src={programicon1} alt="" />
                <p>Graducation degree</p>
            </div>
        </div>
      <div className="program">
        <img src={program2} alt="" />
        <div className="caption">
                <img src={programicon1} alt="" />
                <p>Master degree</p>
            </div>
      </div>
      <div className="program">
        <img src={program3} alt="" />
        <div className="caption">
                <img src={programicon1} alt="" />
                <p>Post education degree</p>
            </div>
      </div>
    </div>
  )
}

export default Programs
