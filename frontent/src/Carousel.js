// import React, { useEffect, useState } from 'react'
// import Axios from "axios";

// export default function Carousel() {
//     const[carousel,setCarousel]=useState([])
//     const[carousel2,setCarousel2]=useState([])
//     useEffect(()=>{
//         Axios.get("http://localhost:3000/carousel")
//         .then(res => setCarousel(res.data))
//         },[])
//     useEffect(()=>{
//         Axios.get("http://localhost:3000/carousel2")
//         .then(res => setCarousel2(res.data))
//         },[])
//   return (
//    <>
   
//    <div className="container-fluid px-0 mb-5">
//         <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">
//             <div className="carousel-inner">
//                 {
//     carousel.map((v)=>{
//         return(
//              <div className="carousel-item active">
//                     <img className="w-100" src={"img/"+v.src} alt=""/>
//                     <div className="carousel-caption">
//                         <div className="container">
//                             <div className="row justify-content-center">
//                                 <div className="col-lg-10 text-start">
//                                     <p className="fs-5 fw-medium text-primary text-uppercase animated slideInRight">{v.name}</p>
//                                     <h1 className="display-1 text-white mb-5 animated slideInRight">{v.heading}</h1>
//                                     <a href="/" className="btn btn-primary py-3 px-5 animated slideInRight">{v.button}</a>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//         )
//     })
//    }
//              {
//              carousel2.map((v)=>{
//                 return(
//                      <div className="carousel-item">
//                     <img className="w-100" src={"img/"+v.src} alt=""/>
//                     <div className="carousel-caption">
//                         <div className="container">
//                             <div className="row justify-content-center">
//                                 <div className="col-lg-10 text-start">
//                                     <p className="fs-5 fw-medium text-primary text-uppercase animated slideInRight">{v.name}</p>
//                                     <h1 className="display-1 text-white mb-5 animated slideInRight">{v.heading}</h1>
//                                     <a href="/" className="btn btn-primary py-3 px-5 animated slideInRight">{v.button}</a>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//                 )
//              })
//              }
               
//             </div>
//             <button className="carousel-control-prev" type="button" data-bs-target="#header-carousel" data-bs-slide="prev">
//                 <span className="carousel-control-prev-icon" aria-hidden="true"></span>
//                 <span className="visually-hidden">Previous</span>
//             </button>
//             <button className="carousel-control-next" type="button" data-bs-target="#header-carousel" data-bs-slide="next">
//                 <span className="carousel-control-next-icon" aria-hidden="true"></span>
//                 <span className="visually-hidden">Next</span>
//             </button>
//         </div>
//     </div>
//    </>
//   )
// }

import React, { useEffect, useState } from 'react'
import Axios from "axios";

export default function Carousel() {

    const [carousel, setCarousel] = useState([])
    const [carousel2, setCarousel2] = useState([])

    useEffect(() => {
        Axios.get("http://localhost:3000/carousel")
            .then(res => setCarousel(res.data))
    }, [])

    useEffect(() => {
        Axios.get("http://localhost:3000/carousel2")
            .then(res => setCarousel2(res.data))
    }, [])


    return (
        <>

            <div className="container-fluid px-0 mb-5">
                <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">

                    <div className="carousel-inner">

                        {
                            carousel.map((v) => {
                                return (
                                    <div className="carousel-item active" key={v.id}>

                                        <img 
                                            className="w-100" 
                                            src={"img/" + v.src} 
                                            alt={v.name}
                                        />

                                        <div className="carousel-caption">
                                            <div className="container">
                                                <div className="row justify-content-center">
                                                    <div className="col-lg-10 text-start">

                                                        <p className="fs-5 fw-medium text-primary text-uppercase animated slideInRight">
                                                            {v.name}
                                                        </p>

                                                        <h1 className="display-1 text-white mb-5 animated slideInRight">
                                                            {v.heading}
                                                        </h1>

                                                        <a 
                                                            href="/" 
                                                            className="btn btn-primary py-3 px-5 animated slideInRight"
                                                        >
                                                            {v.button}
                                                        </a>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                )
                            })
                        }


                        {
                            carousel2.map((v) => {
                                return (
                                    <div className="carousel-item" key={v.id}>

                                        <img 
                                            className="w-100" 
                                            src={"img/" + v.src} 
                                            alt={v.name}
                                        />

                                        <div className="carousel-caption">
                                            <div className="container">
                                                <div className="row justify-content-center">
                                                    <div className="col-lg-10 text-start">

                                                        <p className="fs-5 fw-medium text-primary text-uppercase animated slideInRight">
                                                            {v.name}
                                                        </p>

                                                        <h1 className="display-1 text-white mb-5 animated slideInRight">
                                                            {v.heading}
                                                        </h1>

                                                        <a 
                                                            href="/" 
                                                            className="btn btn-primary py-3 px-5 animated slideInRight"
                                                        >
                                                            {v.button}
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


                    <button 
                        className="carousel-control-prev" 
                        type="button" 
                        data-bs-target="#header-carousel" 
                        data-bs-slide="prev"
                    >
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>


                    <button 
                        className="carousel-control-next" 
                        type="button" 
                        data-bs-target="#header-carousel" 
                        data-bs-slide="next"
                    >
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>


                </div>
            </div>

        </>
    )
}