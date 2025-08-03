import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonial from './Components/Testimonial/Testimonial'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Videoplayer from './Components/Videoplayer/Videoplayer'

const App = () => {
  const [playState , setplaystate]=useState(false);

  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle='Our Program' title='What we Offer'/>
      <Programs/>
      <About setplaystate={setplaystate}/>
      <Title subTitle='Gallery' title='Campus Photos'/>
      <Campus/>
      <Title subTitle='TESTIMONIALS' title='What student says'/>
      <Testimonial/>
      <Title subTitle='Contact us' title='Get in touch'/>
      <Contact/>
      <Footer/>
      </div>
     <Videoplayer playState={playState}setplaystate={setplaystate}/>
      
    </div>
  )
}

export default App
