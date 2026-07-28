import React from 'react'

export default function Topbar() {
  return (
    <>

      <div className="container-fluid bg-dark px-0">

        <div className="row g-0 d-none d-lg-flex">

          <div className="col-lg-6 ps-5 text-start">

            <div className="h-100 d-inline-flex align-items-center text-white">

              <span>Follow Us:</span>

              <a 
                className="btn btn-link text-light" 
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-facebook-f"></i>
              </a>


              <a 
                className="btn btn-link text-light" 
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-twitter"></i>
              </a>


              <a 
                className="btn btn-link text-light" 
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fab fa-linkedin-in"></i>
              </a>


              <a 
                className="btn btn-link text-light" 
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-instagram"></i>
              </a>

            </div>

          </div>



          <div className="col-lg-6 text-end">

            <div className="h-100 topbar-right d-inline-flex align-items-center text-white py-2 px-5">

              <span className="fs-5 fw-bold me-2">
                <i className="fa fa-phone-alt me-2"></i>
                Call Us:
              </span>

              <span className="fs-5 fw-bold">
                +012 345 6789
              </span>

            </div>

          </div>


        </div>

      </div>

    </>
  )
}