import Axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Project() {

    const [project, setProject] = useState([]);

    useEffect(() => {
        Axios.get("http://localhost:3000/project")
            .then(res => setProject(res.data))
    }, [])


    return (
        <>


            <div className="container-fluid bg-dark pt-5 my-5 px-0">


                <div className="text-center mx-auto mt-5" style={{maxWidth:"600px"}}>

                    <p className="fw-medium text-uppercase text-primary mb-2">
                        Our Projects
                    </p>

                    <h1 className="display-5 text-white mb-5">
                        See What We Have Completed Recently
                    </h1>

                </div>



                <div 
                    id="projectCarousel" 
                    className="carousel slide" 
                    data-bs-ride="carousel" 
                    data-bs-interval="3000"
                >


                    <div className="carousel-inner">


                        <div className="carousel-item active">

                            <div className="row g-4 px-4">


                                {
                                    project.map((v)=>{

                                        return(

                                            <div 
                                                className="col-md-4"
                                                key={v.id}
                                            >

                                                <div className="project-item">

                                                    <img 
                                                        className="img-fluid" 
                                                        src={"/img/" + v.src} 
                                                        alt={v.title}
                                                    />

                                                    <h5 className="text-primary text-center mt-2">
                                                        {v.title}
                                                    </h5>

                                                </div>

                                            </div>

                                        )

                                    })
                                }


                            </div>

                        </div>



                        <div className="carousel-item">

                            <div className="row g-4 px-4">


                                {
                                    project.map((v)=>{

                                        return(

                                            <div 
                                                className="col-md-4"
                                                key={v.id}
                                            >

                                                <div className="project-item">

                                                    <img 
                                                        className="img-fluid" 
                                                        src={"/img/" + v.src} 
                                                        alt={v.title}
                                                    />

                                                    <h5 className="text-primary text-center mt-2">
                                                        {v.title}
                                                    </h5>

                                                </div>

                                            </div>

                                        )

                                    })
                                }


                            </div>

                        </div>



                    </div>



                    <button 
                        className="carousel-control-prev" 
                        type="button" 
                        data-bs-target="#projectCarousel" 
                        data-bs-slide="prev"
                    >

                        <span className="carousel-control-prev-icon"></span>

                    </button>



                    <button 
                        className="carousel-control-next" 
                        type="button" 
                        data-bs-target="#projectCarousel" 
                        data-bs-slide="next"
                    >

                        <span className="carousel-control-next-icon"></span>

                    </button>


                </div>


            </div>


        </>
    )
}