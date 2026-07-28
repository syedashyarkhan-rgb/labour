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
   <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">

    <div className="container py-5">

        <h1 className="display-3 text-white animated slideInRight">
            About Us
        </h1>

        <nav aria-label="breadcrumb">

            <ol className="breadcrumb animated slideInRight mb-0">

                <li className="breadcrumb-item">
                    <a href="/">Home</a>
                </li>

                <li className="breadcrumb-item">
                    <a href="/pages">Pages</a>
                </li>

                <li className="breadcrumb-item active" aria-current="page">
                    About Us
                </li>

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
