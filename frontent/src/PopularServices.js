import React, { useEffect, useState } from 'react'
import Topbar from './Topbar'
import Header from './Header'
// import Services from './Services'
import Testimonial from './Testimonial'
import Footer from './Footer'
import Axios from 'axios'

export default function PopularServices() {
    const [service,setService]=useState([]);
     useEffect(()=>{
        Axios.get("http://localhost:3000/service")
        .then(res => setService(res.data))
        },[])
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
            Services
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
                    Services
                </li>

            </ol>

        </nav>

    </div>

</div>


<div className="container-xxl py-5">

    <div className="container">

        <div 
            className="text-center mx-auto pb-4 wow fadeInUp" 
            data-wow-delay="0.1s" 
            style={{maxWidth:"600px"}}
        >

            <p className="fw-medium text-uppercase text-primary mb-2">
                Our Services
            </p>

            <h1 className="display-5 mb-4">
                We Provide Best Industrial Services
            </h1>

        </div>


        <div className="row gy-5 gx-4">

            {
                service.map((v)=>{

                    return(

                        <div 
                            className="col-md-6 col-lg-4 wow fadeInUp" 
                            data-wow-delay="0.1s"
                            key={v.id}
                        >

                            <div className="service-item">


                                <img 
                                    className="img-fluid" 
                                    src={"img/" + v.src} 
                                    alt={v.title}
                                />


                                <div className="service-img">

                                    <img 
                                        className="img-fluid" 
                                        src={"img/" + v.pic} 
                                        alt={v.title}
                                    />

                                </div>



                                <div className="service-detail">

                                    <div className="service-title">

                                        <hr className="w-25"/>

                                        <h3 className="mb-0">
                                            {v.title}
                                        </h3>

                                        <hr className="w-25"/>

                                    </div>



                                    <div className="service-text">

                                        <p className="text-white mb-0">
                                            {v.para}
                                        </p>

                                    </div>


                                </div>



                                <a 
                                    className="btn btn-light" 
                                    href="/service"
                                >
                                    {v.button}
                                </a>


                            </div>

                        </div>

                    )

                })
            }


        </div>


    </div>

</div>
    
    {/* <!-- Service End --> */}


    {/* <!-- Testimonial Start --> */}
    <Testimonial/>
    {/* <!-- Testimonial End --> */}


    {/* <!-- Footer Start --> */}
    <Footer/>
    {/* <!-- Footer End --> */}

   
   </>
  )
}
