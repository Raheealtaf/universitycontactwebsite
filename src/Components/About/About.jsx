import React from 'react'
import './About.css'
import aboutimg from '../../../edusity_assets/about.png'
import playicon from '../../../edusity_assets/play-icon.png'

const About = ({setplaystate}) => {
  return (
    <div  className='about'>
        <div className="aboutleft">
        <img src={aboutimg} alt=""className='about-img' />
        <img src={playicon} alt=""className='play-icon' onClick={()=>{setplaystate(true)}}/>
        </div>
        <div className="aboutright">
        <h3>About University</h3>
        <h2>Nurturing Tomorrow's Today</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil natus, perferendis itaque saepe illum fugiat adipisci eius recusandae dolorum, nesciunt debitis odit voluptatem quas! Molestias illum minus quia earum velit.
       debitis maiores nisi sint blanditiis animi consectetur id modi quia quidem tenetur eum.
        Eaque, at culpa illum expedita quas asperiores fuga eligendi deleniti! Cumque sapiente ea suscipit dolor quo ratione, et debitis accusantium eaque eos tempore repudiandae consectetur eligendi porro culpa. Ad, assumenda?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil natus, perferendis itaque saepe illum fugiat adipisci eius recusandae dolorum, nesciunt debitis odit voluptatem quas! Molestias illum minus quia earum velit.
   apiente ea suscipit dolor quo ratione, et debitis accusantium eaque eos tempore repudiandae consectetur eligendi porro culpa. Ad, assumenda?</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil natus, perferendis itaque saepe illum fugiat adipisci eius recusandae dolorum, nesciunt debitis odit voluptatem quas! Molestias illum minus quia earum velit.
      riores fuga eligendi deleniti! Cumque sapiente ea suscipit dolor quo ratione, et debitis accusantium eaque eos tempore repudiandae consectetur eligendi porro culpa. Ad, assumenda?</p>
        </div>
      
    </div>
  )
}

export default About
