import { useState } from "react";
import Axios from "axios";
import "./login.css"
export default function UserRegister(){
	const[name,setName]=useState("")
	const[email,setEmail]=useState("")
	const[password,setPassword]=useState("")

	const handleRegister = () => {
		Axios.post("http://localhost:3000/userregister", {
			name,
			password,
			email
		})
		.then(res => {
			if (res.data.success) {
				alert("Registered ✅");
			}
		});
	};

	
    return (

        <>
        {/* <div className="contact">
		<div className="container">
			<div className="row">
				<div className="col-lg-12">
					
					
					 <div className="contact_form"> <br/><br/>
						<div className="contact_title"> Register </div>

						<div className="contact_form_container">
							<form action="post" >
								<input id="contact_form_name" className="input_field contact_form_name" value={name}  onChange={(e)=>{setName(e.target.value)}} type="text" placeholder= "Name" required="required" data-error="Name is required." />
								<input id="contact_form_name" className="input_field contact_form_name" value={password}  onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder= "Password" required="required" data-error="Password is required." />
								<input id="contact_form_email" className="input_field contact_form_email" value={email}  onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="Email Address" required="required" data-error="Valid email is required." />

								<button id="contact_send_btn" type="button" className="contact_send_btn trans_200"onClick={handleRegister} value="Submit"> Create Account </button>
							</form>
							<div className="card-body text-center">
							<div className="card-title"><a href="/login">Alrady have an Account</a></div>
							
						
						</div>
						</div>
					</div>
						
						
				</div>
				
			</div>

		

			

		</div>
	</div> */}

	        <div>

    <div className="overlay"></div>

    <div className="container position-relative">

        <div className="row justify-content-center">

            <div className="col-lg-5 col-md-7">

                <div className="card shadow-lg border-0 rounded-4">

                    <div className="card-body p-5">

                        <h2 className="text-center text-primary fw-bold mb-4">
                            Register
                        </h2>

                        <form>

                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Username
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Username"
                                    value={name}
                                    onChange={(e)=>setName(e.target.value)}
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                />

                            </div>
							   <div className="mb-4">

                                <label className="form-label fw-semibold">
                                    Email
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={(e)=>setEmail(e.target.value)}
                                />

                            </div>

                            <button
                                type="button"
                                onClick={handleRegister}
                                className="btn btn-primary w-100 py-2"
                            >
                                REGISTER
                            </button>

                        </form>

                        <div className="text-center mt-4" style={{color:"black"}}>

                            Don't have an account?

                            <br/>

                            <a href="/login" className="text-decoration-none fw-bold" style={{color:"red"}}>
                                Create Account
                            </a>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>
        
        
        </>
    )
}