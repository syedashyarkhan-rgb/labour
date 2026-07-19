import React from 'react'
import Topbar from './Topbar'
import Header from './Header'
import Testimonial from './Testimonial'
import Footer from './Footer'

export default function PopularTestimonial() {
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
            <h1 class="display-3 text-white animated slideInRight">Testimonial</h1>
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb animated slideInRight mb-0">
                    <li class="breadcrumb-item"><a href="#">Home</a></li>
                    <li class="breadcrumb-item"><a href="#">Pages</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Testimonial</li>
                </ol>
            </nav>
        </div>
    </div>
    {/* <!-- Page Header End --> */}


    {/* <!-- Testimonial Start --> */}
   <Testimonial/>
    {/* <!-- Testimonial End --> */}
        

    {/* <!-- Footer Start --> */}
   <Footer/>
    {/* <!-- Footer End --> */}

   </>
  )
}
