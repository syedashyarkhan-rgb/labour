import React, { useEffect, useState } from 'react'
import Axios from 'axios';

export default function About() {
    const [about,setAbout]=useState([]);
    useEffect(()=>{
            Axios.get("http://localhost:3000/about")
            .then(res => setAbout(res.data))
            },[])
  return (
   <>
    <div className="container-xxl py-5">
        <div className="container">
            <div className="row g-5">
               {
                about.map((v)=>{
                    return(
                        <>
                         <div className="col-lg-6">
                    <div className="row gx-3 h-100">
                        <div className="col-6 align-self-start wow fadeInUp" data-wow-delay="0.1s">
                            <img className="img-fluid" src={"img/"+v.src} alt='About'/>
                        </div>
                        <div className="col-6 align-self-end wow fadeInDown" data-wow-delay="0.1s">
                            <img className="img-fluid" src={"img/"+v.pic} alt='About'/>
                        </div>
                    </div>
                </div>
                <div className="col-lg-6 wow fadeIn" data-wow-delay="0.5s">
                    <p className="fw-medium text-uppercase text-primary mb-2">{v.name} </p>
                    <h1 className="display-5 mb-4">{v.title}</h1>
                    <p className="mb-4">{v.para}</p>
                    <div className="d-flex align-items-center mb-4">
                        <div className="flex-shrink-0 bg-primary p-4">
                            <h1 className="display-2">{v.number} </h1>
                            <h5 className="text-white">{v.para1} </h5>
                            <h5 className="text-white">{v.para2}</h5>
                        </div>
                        <div className="ms-4">
                            <p><i className="fa fa-check text-primary me-2"></i>{v.word1}</p>
                            <p><i className="fa fa-check text-primary me-2"></i>{v.word2}</p>
                            <p><i className="fa fa-check text-primary me-2"></i>{v.word3}</p>
                            <p><i className="fa fa-check text-primary me-2"></i>{v.word4}</p>
                            <p className="mb-0"><i className="fa fa-check text-primary me-2"></i>{v.word5}</p>
                        </div>
                    </div>
                    <div className="row pt-2">
                        <div className="col-sm-6">
                            <div className="d-flex align-items-center">
                                <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                                    <i className={""+v.icon1}></i>
                                </div>
                                <div className="ms-3">
                                    <p className="mb-2">{v.emailname}</p>
                                    <h5 className="mb-0">{v.email}</h5>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6">
                            <div className="d-flex align-items-center">
                                <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                                    <i className={""+v.icon2}></i>
                                </div>
                                <div className="ms-3">
                                    <p className="mb-2">{v.callname}</p>
                                    <h5 className="mb-0">{v.pnumber}</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                        </>
                    )
                })
               }
            </div>
        </div>
    </div>
   </>
  )
}
