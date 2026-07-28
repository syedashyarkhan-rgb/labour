import React, { useEffect, useState } from 'react'
import Axios from 'axios';

export default function Facts() {

    const [fact, setFact] = useState([]);

    useEffect(() => {
        Axios.get("http://localhost:3000/facts")
            .then(res => setFact(res.data))
    }, [])


    return (
        <>

            <div className="container-fluid facts my-5 p-5">

                <div className="row g-5">

                    {
                        fact.map((v) => {

                            return (

                                <div 
                                    className="col-md-6 col-xl-3 wow fadeIn" 
                                    data-wow-delay="0.1s"
                                    key={v.id}
                                >

                                    <div className="text-center border p-5">

                                        <i className={v.icon}></i>

                                        <h1 
                                            className="display-2 text-primary mb-0" 
                                            data-toggle="counter-up"
                                        >
                                            {v.number}
                                        </h1>

                                        <span className="fs-5 fw-semi-bold text-white">
                                            {v.name}
                                        </span>

                                    </div>

                                </div>

                            )

                        })
                    }

                </div>

            </div>

        </>
    )
}