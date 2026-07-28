import React, { useEffect, useState } from 'react'
import Topbar from './Topbar'
import Header from './Header'
import Footer from './Footer'
import  Axios  from 'axios';

export default function PopularTeam() {
   const [team,setTeam]=useState([]);
     useEffect(()=>{
        Axios.get("http://localhost:3000/team1")
        .then(res => setTeam(res.data))
        },[])
  return (
    <>

      <Topbar/>
    {/* <!-- Topbar End --> */}


    {/* <!-- Navbar Start --> */}
   <Header/>
    {/* <!-- Navbar End --> */}


    {/* <!-- Page Header Start --> */}
   <div className="container-fluid page-header py-5 mb-5 wow fadeIn" data-wow-delay="0.1s">

    <div className="container py-5">

        <h1 className="display-3 text-white animated slideInRight">
            Our Team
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
                    Our Team
                </li>

            </ol>

        </nav>

    </div>

</div>


<div className="container-xxl py-5">

    <div className="container">

        <div 
            className="text-center mx-auto wow fadeInUp" 
            data-wow-delay="0.1s" 
            style={{maxWidth:"600px"}}
        >

            <p className="fw-medium text-uppercase text-primary mb-2">
                Our Team
            </p>

            <h1 className="display-5 mb-5">
                Dedicated Team Members
            </h1>

        </div>


        <div className="row g-4">

            {
                team.map((v)=>{

                    return (

                        <div 
                            className="col-lg-4 col-md-6 wow fadeInUp" 
                            data-wow-delay="0.1s"
                            key={v.id}
                        >

                            <div className="team-item">


                                <img 
                                    className="img-fluid" 
                                    src={"img/" + v.src} 
                                    alt={v.title}
                                />


                                <div className="d-flex">


                                    <div 
                                        className="flex-shrink-0 btn-square bg-primary" 
                                        style={{width:"90px", height:"90px"}}
                                    >

                                        <i className={v.shareicon}></i>

                                    </div>



                                    <div 
                                        className="position-relative overflow-hidden bg-light d-flex flex-column justify-content-center w-100 ps-4"
                                        style={{height:"90px"}}
                                    >

                                        <h5>
                                            {v.title}
                                        </h5>


                                        <span className="text-primary">
                                            {v.name}
                                        </span>



                                        <div className="team-social">


                                            <a 
                                                className="btn btn-square btn-dark rounded-circle mx-1" 
                                                href="/"
                                            >

                                                <i className={v.icon1}></i>

                                            </a>



                                            <a 
                                                className="btn btn-square btn-dark rounded-circle mx-1" 
                                                href="/"
                                            >

                                                <i className={v.icon2}></i>

                                            </a>



                                            <a 
                                                className="btn btn-square btn-dark rounded-circle mx-1" 
                                                href="/"
                                            >

                                                <i className={v.icon3}></i>

                                            </a>


                                        </div>


                                    </div>


                                </div>


                            </div>


                        </div>

                    )

                })
            }


        </div>


    </div>

</div>
    {/* <!-- Team End --> */}


    {/* <!-- Footer Start --> */}
   <Footer/>
    {/* <!-- Footer End --> */}

    </>
  )
}
