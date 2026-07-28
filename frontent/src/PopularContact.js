import Axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function PopularContact() {

    const [contact, setContact] = useState([]);

    useEffect(() => {
        Axios.get("http://localhost:3000/contact")
            .then(res => setContact(res.data))
    }, [])


    return (
        <>

            <div className="container-xxl py-5">
                <div className="container">

                    <div className="row g-5 justify-content-center mb-5">

                        {
                            contact.map((v) => {

                                return (
                                    <div 
                                        className="col-lg-4 col-md-6 wow fadeInUp" 
                                        data-wow-delay="0.1s"
                                        key={v.id}
                                    >

                                        <div className="bg-light text-center h-100 p-5">

                                            <div 
                                                className="btn-square bg-white rounded-circle mx-auto mb-4" 
                                                style={{width:"90px", height:"90px"}}
                                            >
                                                <i className={v.icon}></i>
                                            </div>


                                            <h4 className="mb-3">{v.name}</h4>

                                            <p className="mb-2">{v.number}</p>

                                            <p className="mb-4">{v.numbers}</p>


                                            <a 
                                                className="btn btn-primary px-4" 
                                                href="tel:+0123456789"
                                            >
                                                {v.button}

                                                <i className="fa fa-arrow-right ms-2"></i>

                                            </a>

                                        </div>

                                    </div>
                                )

                            })
                        }


                    </div>


                    <div className="row mb-5">

                        <div className="col-12 wow fadeInUp" data-wow-delay="0.1s">

                            <iframe 
                                className="w-100"
                                src="https://www.google.com/maps/embed?pb=!1m18"
                                frameBorder="0"
                                style={{minHeight:"450px", border:"0"}}
                                allowFullScreen
                                aria-hidden="false"
                                tabIndex="0"
                                title="Google Map"
                            ></iframe>

                        </div>

                    </div>


                    <div className="row g-5">

                        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">

                            <p className="fw-medium text-uppercase text-primary mb-2">
                                Contact Us
                            </p>


                            <h1 className="display-5 mb-4">
                                If You Have Any Queries, Please Feel Free To Contact Us
                            </h1>


                            <p className="mb-4">
                                The contact form is currently inactive. 
                                Get a functional and working contact form.
                                <a href="https://htmlcodex.com/contact-form">
                                    Download Now
                                </a>
                            </p>


                        </div>



                        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">

                            <form>

                                <div className="row g-3">


                                    <div className="col-md-6">

                                        <div className="form-floating">

                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                id="name" 
                                                placeholder="Your Name"
                                            />

                                            <label htmlFor="name">
                                                Your Name
                                            </label>

                                        </div>

                                    </div>



                                    <div className="col-md-6">

                                        <div className="form-floating">

                                            <input 
                                                type="email" 
                                                className="form-control" 
                                                id="email" 
                                                placeholder="Your Email"
                                            />

                                            <label htmlFor="email">
                                                Your Email
                                            </label>

                                        </div>

                                    </div>



                                    <div className="col-12">

                                        <div className="form-floating">

                                            <textarea 
                                                className="form-control" 
                                                placeholder="Leave a message here" 
                                                id="message"
                                                style={{height:"150px"}}
                                            ></textarea>


                                            <label htmlFor="message">
                                                Message
                                            </label>

                                        </div>

                                    </div>



                                    <div className="col-12">

                                        <button 
                                            className="btn btn-primary py-3 px-5" 
                                            type="submit"
                                        >
                                            Send Message
                                        </button>

                                    </div>


                                </div>

                            </form>

                        </div>


                    </div>


                </div>
            </div>

        </>
    )
}
