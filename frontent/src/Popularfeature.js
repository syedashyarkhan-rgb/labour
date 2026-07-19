import React from 'react'
import Topbar from './Topbar'
import Header from './Header'
import Feature from './Feature'
import Footer from './Footer'
import Video from './Video'

export default function Popularfeature() {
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
            <h1 class="display-3 text-white animated slideInRight">Features</h1>
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb animated slideInRight mb-0">
                    <li class="breadcrumb-item"><a href="#">Home</a></li>
                    <li class="breadcrumb-item"><a href="#">Pages</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Features</li>
                </ol>
            </nav>
        </div>
    </div>
    {/* <!-- Page Header End --> */}


    {/* <!-- Features Start --> */}
   <Feature/>
    {/* <!-- Features End --> */}


    {/* <!-- Video Modal Start --> */}
   <Video/>
    {/* <!-- Video Modal End --> */}


    {/* <!-- Footer Start --> */}
   <Footer/>
    {/* <!-- Footer End --> */}
   </>
  )
}
