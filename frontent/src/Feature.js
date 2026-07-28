



import React, { useEffect, useState } from 'react'
import Axios from 'axios';

export default function Feature() {

    const [feature, setFeature] = useState([]);

    useEffect(() => {
        Axios.get("http://localhost:3000/feature")
            .then(res => setFeature(res.data))
    }, [])


    return (
        <>

            <div className="container-xxl py-5">

                <div className="container">

                    <div className="row g-5 align-items-center">

                        {
                            feature.map((v) => {

                                return (

                                    <React.Fragment key={v.id}>

                                        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">

                                            <div className="position-relative me-lg-4">

                                                <img 
                                                    className="img-fluid w-100" 
                                                    src={"img/" + v.src} 
                                                    alt={v.name}
                                                />

                                                <span
                                                    className="position-absolute top-50 start-100 translate-middle bg-white rounded-circle d-none d-lg-block"
                                                    style={{width:"120px", height:"120px"}}
                                                ></span>


                                                <button 
                                                    type="button" 
                                                    className={v.icon} 
                                                    data-bs-toggle="modal"
                                                    data-src="https://www.youtube.com/embed/DWRcNpR6Kdc" 
                                                    data-bs-target="#videoModal"
                                                >
                                                    <span></span>
                                                </button>

                                            </div>

                                        </div>



                                        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">

                                            <p className="fw-medium text-uppercase text-primary mb-2">
                                                {v.name}
                                            </p>


                                            <h1 className="display-5 mb-4">
                                                {v.heading}
                                            </h1>


                                            <p className="mb-4">
                                                {v.para}
                                            </p>



                                            <div className="row gy-4">


                                                <div className="col-12">

                                                    <div className="d-flex">

                                                        <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                                                            <i className={v.icon1}></i>
                                                        </div>

                                                        <div className="ms-4">
                                                            <h4>{v.title1}</h4>
                                                            <span>{v.paragraph1}</span>
                                                        </div>

                                                    </div>

                                                </div>




                                                <div className="col-12">

                                                    <div className="d-flex">

                                                        <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                                                            <i className={v.icon2}></i>
                                                        </div>

                                                        <div className="ms-4">
                                                            <h4>{v.title2}</h4>
                                                            <span>{v.paragraph2}</span>
                                                        </div>

                                                    </div>

                                                </div>




                                                <div className="col-12">

                                                    <div className="d-flex">

                                                        <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                                                            <i className={v.icon3}></i>
                                                        </div>

                                                        <div className="ms-4">
                                                            <h4>{v.title3}</h4>
                                                            <span>{v.paragraph3}</span>
                                                        </div>

                                                    </div>

                                                </div>



                                            </div>


                                        </div>


                                    </React.Fragment>

                                )

                            })
                        }


                    </div>

                </div>

            </div>


        </>
    )
}