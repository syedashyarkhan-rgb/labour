import React from 'react'
import Topbar from './Topbar'
import Header from './Header'
import About from './About'
import Facts from './Facts'
import Team from './Team'
import Video from './Video'
import Footer from './Footer'

export default function PopularAbout() {
  return (
   <>
    {/* <!-- Topbar Start --> */}
    <Topbar/>
    {/* <!-- Topbar End --> */}


    {/* <!-- Navbar Start --> */}
    <Header/>
    {/* <!-- Navbar End --> */}


    {/* <!-- Page Header Start --> */}
    <div class="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div class="container py-5">
            <h1 class="display-3 text-white animated slideInRight">About Us</h1>
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb animated slideInRight mb-0">
                    <li class="breadcrumb-item"><a href="#">Home</a></li>
                    <li class="breadcrumb-item"><a href="#">Pages</a></li>
                    <li class="breadcrumb-item active" aria-current="page">About Us</li>
                </ol>
            </nav>
        </div>
    </div>
    {/* <!-- Page Header End --> */}


    {/* <!-- About Start --> */}
    <About/>
    {/* <!-- About End --> */}


    {/* <!-- Facts Start --> */}
    <Facts/>
    {/* <!-- Facts End --> */}


    {/* <!-- Team Start --> */}
    <Team/>
    {/* <!-- Team End --> */}


    {/* <!-- Video Modal Start --> */}
    <Video/>
    {/* <!-- Video Modal End --> */}


    {/* <!-- Footer Start --> */}
    <Footer/>
    {/* <!-- Footer End --> */}
   
   </>
  )
}
