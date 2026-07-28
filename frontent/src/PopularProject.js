import React from 'react'
import Topbar from './Topbar'
import Header from './Header'
import Project from './Project'
import Footer from './Footer'

export default function PopularProject() {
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
            Projects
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
                    Projects
                </li>

            </ol>

        </nav>

    </div>

</div>
    {/* <!-- Page Header End --> */}


    {/* <!-- Project Start --> */}
   <Project/>
    {/* <!-- Project End --> */}


    {/* <!-- Footer Start --> */}
    <Footer/>
    {/* <!-- Footer End --> */}
    </>
  )
}
