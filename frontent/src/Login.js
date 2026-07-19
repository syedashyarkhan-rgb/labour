import { useContext, useState } from "react";   
import Axios from "axios";
import "./login.css"
import AuthContext from "./AuthContext";      
import { useNavigate } from "react-router-dom";


export default function Login(){
	
	
	const [name,setName]=useState("")
	const [password,setPassword]=useState("")
	const [email,setEmail]=useState("")

	const {login} = useContext(AuthContext)
    const navigate = useNavigate()

const handleLogin = () => {
    Axios.post("http://localhost:3000/login", {
        name,
        password,
        email
    })
    .then(res => {
        if (res.data.success) {

            // Token AuthContext + localStorage me save hoga
            // login(res.data.token);
            console.log(res.data);
            login(res.data.token);
            if(res.data.role === "admin"){
                navigate("/admin")
            }else{
              navigate("/dashboard");
            }

            alert("Login Success ✅");

            // Dashboard par bhej do
           

        } else {
            alert("Wrong Credentials ❌");
        }
    });
};
	//  const handleLogin = () => {
	// 	Axios.post("http://localhost:3000/login", {
    //         name,
    //         password,
    //         email
    //     })
    //     .then(res => {
    //         if (res.data.success) {
               

               
    //             alert("Login Success ✅");
                

    //         } else {
    //             alert("Wrong Credentials ❌");
    //         }
    //     });
	// };

//     const handleLogin = () => {
// 		Axios.post("http://localhost:3000/mlogin", {
//   name,
//   password
// })
// .then(res => {
//   if (res.data.success) {
//     alert("Login Success ✅");
//   } else {
//     alert("Wrong Credentials ❌");
//   }
// });
// 	};

	

		
    return (

        <>
     
         

        <div>

    <div className="overlay"></div>

    <div className="container position-relative">

        <div className="row justify-content-center">

            <div className="col-lg-5 col-md-7">

                <div className="card shadow-lg border-0 rounded-4">

                    <div className="card-body p-5">

                        <h2 className="text-center text-primary fw-bold mb-4">
                            Login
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
                                onClick={handleLogin}
                                className="btn btn-primary w-100 py-2"
                            >
                                Login
                            </button>

                        </form>

                        <div className="text-center mt-4"style={{color:"black"}}>

                            Don't have an account?

                            <br/>

                            <a href="/register" className="text-decoration-none fw-bold" style={{color:"red"}}>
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


