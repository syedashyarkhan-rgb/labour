import React, { useEffect, useState } from 'react'
import Axios from 'axios'


export default function Testimonial() {
 const [testie,setTestie]=useState([])
  useEffect(()=>{
        Axios.get("http://localhost:3000/testimonial")
        .then(res => setTestie(res.data))
        },[])
  return (
    <>
   
<div className="container-xxl py-5">
  <div className="container">
    
    <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
      <p className="fw-medium text-uppercase text-primary mb-2">Testimonial</p>
      <h1 className="display-5 mb-5">What Our Clients Say!</h1>
    </div>

    <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">

      <div className="carousel-inner">

        {/* Item 1 */}
       {
        testie.map((v)=>{
          return(
              <div className="carousel-item active text-center">
          <img
            className="rounded-circle mb-4"
            src={"/img/"+v.src}
            style={{ width: "100px", height: "100px" }}
            alt=""
          />
          <div className="p-4">
            <p>
              {v.para}
            </p>
            <h5>{v.title}</h5>
            <span>{v.name}</span>
          </div>
        </div>
          )
        })
       }
        {/* Item 2 */}
        {/* <div className="carousel-item text-center">
          <img
            className="rounded-circle mb-4"
            src="/img/testimonial-2.jpg"
            style={{ width: "100px", height: "100px" }}
            alt=""
          />
          <div className="p-4">
            <p>Magna ut diam sit amet stet eos sed clita erat magna.</p>
            <h5>Client Name</h5>
            <span>Profession</span>
          </div>
        </div> */}

        {/* Item 3 */}
        {/* <div className="carousel-item text-center">
          <img
            className="rounded-circle mb-4"
            src="/img/testimonial-3.jpg"
            style={{ width: "100px", height: "100px" }}
            alt=""
          />
          <div className="p-4">
            <p>Elitr erat sit sit erat at rebum justo sea clita.</p>
            <h5>Client Name</h5>
            <span>Profession</span>
          </div>
        </div> */}

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#testimonialCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>

  </div>
</div>

    
    </>
  )
}
