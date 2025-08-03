import React from 'react'
import './Hero.css'
import arrow from '../../../edusity_assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
    <h1>We Ensure btter education for a better world</h1>
    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. At voluptates a ullam dolor ex velit distinctio ut dolores ad iure possimus sint blanditiis commodi atque culpa, laboriosam earum? Temporibus, aliquid.</p>
    <button className='btn'>Explore More <img src={arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero
