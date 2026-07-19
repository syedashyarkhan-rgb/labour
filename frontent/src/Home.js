import React from 'react'
import Topbar from './Topbar'
import Header from './Header'
import Carousel from './Carousel'
import About from './About'
import Facts from './Facts'
import Feature from './Feature'
import Video from './Video'
import Services from './Services'
import Project from './Project'
import Team from './Team'
import Testimonial from './Testimonial'
import Footer from './Footer'

export default function Home() {
  return (
 <>
  {/* <!-- Spinner Start --> */}
   <Topbar/>
    {/* <!-- Topbar End --> */}


    {/* <!-- Navbar Start --> */}
    <Header/>
    {/* <!-- Navbar End --> */}


    {/* <!-- Carousel Start --> */}
    <Carousel/>
    {/* <!-- Carousel End --> */}


    {/* <!-- About Start --> */}
     <About/>
    {/* <!-- About End --> */}


    {/* <!-- Facts Start --> */}
    <Facts/>
    {/* <!-- Facts End --> */}


    {/* <!-- Features Start --> */}
    <Feature/>
    {/* <!-- Features End --> */}


    {/* <!-- Video Modal Start --> */}
    <Video/>
    {/* <!-- Video Modal End --> */}


    {/* <!-- Service Start --> */}
    <Services/>
    {/* <!-- Service End --> */}


    {/* <!-- Project Start --> */}
   <Project/>
    {/* <!-- Project End --> */}


    {/* <!-- Team Start --> */}
    <Team/>
    {/* <!-- Team End --> */}


    {/* <!-- Testimonial Start --> */}
   <Testimonial/>
    {/* <!-- Testimonial End --> */}


    {/* <!-- Footer Start --> */}
  <Footer/>
    {/* <!-- Footer End --> */}


 </>
  )
}
