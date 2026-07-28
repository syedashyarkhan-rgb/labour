import React from 'react'

export default function Header() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white navbar-light sticky-top py-0 pe-5">

        <a href="/" className="navbar-brand ps-5 me-0">
          <h1 className="text-white m-0">Industro</h1>
        </a>


        <button 
          type="button" 
          className="navbar-toggler me-0" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarCollapse"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div className="collapse navbar-collapse" id="navbarCollapse">

          <div className="navbar-nav ms-auto p-4 p-lg-0">

            <a href="/home" className="nav-item nav-link active">
              Home
            </a>

            <a href="/about" className="nav-item nav-link">
              About
            </a>

            <a href="/service" className="nav-item nav-link">
              Services
            </a>


            <div className="nav-item dropdown">

              <a 
                href="/pages" 
                className="nav-link dropdown-toggle" 
                data-bs-toggle="dropdown"
              >
                Pages
              </a>


              <div className="dropdown-menu bg-light m-0">

                <a href="/project" className="dropdown-item">
                  Projects
                </a>

                <a href="/feature" className="dropdown-item">
                  Features
                </a>

                <a href="/team" className="dropdown-item">
                  Our Team
                </a>

                <a href="/testimonial" className="dropdown-item">
                  Testimonial
                </a>
              </div>

            </div>


            <a href="/contact" className="nav-item nav-link">
              Contact
            </a>

          </div>


          <a href="/" className="btn btn-primary px-3 d-none d-lg-block">
            Get A Quote
          </a>


        </div>

      </nav>
    </>
  )
}