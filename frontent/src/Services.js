import React, { useEffect, useState } from 'react'
import Axios from 'axios'

export default function Services() {

    const [services, setServices] = useState([])

    useEffect(() => {
        Axios.get("http://localhost:3000/service1")
            .then(res => setServices(res.data))
    }, [])


    return (
        <>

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
                            services.map((v)=>{

                                return (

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


        </>
    )
}