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
   <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">

    <div className="container py-5">

        <h1 className="display-3 text-white animated slideInRight">
            Features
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
                    Features
                </li>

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
