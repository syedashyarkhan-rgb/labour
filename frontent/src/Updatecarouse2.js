import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updatecarouse2() {
        const [pic,setPic]=useState([]);
        const [name,setName]=useState("");
        const [heading,setHeading]=useState("");
        const [button,setButton]=useState("");

        const {id} = useParams();
    


    useEffect(()=>{
    Axios.get("http://localhost:3000/singlecarousel2/"+id,
           {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`     
            }
          }
    )
    .then(res=> {
        // console.log(res.data)

        const data = res.data[0]; 

        setPic(data.src)
        setName(data.name)
        setHeading(data.heading)
        setButton(data.button)
    })  
},[id])

      const add = (e) => {
    e.preventDefault()

    const data = new FormData();
    data.append("picture", pic[0]);
    data.append("name", name);
    data.append("heading", heading);
    data.append("button", button);

    Axios.put(`http://localhost:3000/updatecarouse2/${id}`, data, 
           {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`     
            }
          }
    )
    .then(res => console.log(res.data))
    .catch(err => console.log(err));
}

  return (
    <>
     <table>
                   <tbody>
                     <tr>
                         <th><label>IMG: </label></th><td><input type="file"  onChange={(e)=>{setPic(e.target.files)}} /></td>
                     </tr>
                     <tr>
                         <th><label> NAME: </label></th><td><input type="text" value={name}  onChange={(e)=>{setName(e.target.value)}} /></td>
                     </tr>
                     <tr>
                         <th><label> HEADING: </label></th><td><input type="text" value={heading} onChange={(e)=>{setHeading(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> BUTTON: </label></th><td><input type="text" value={button} onChange={(e)=>{setButton(e.target.value)}} /></td>
                    </tr>

                   </tbody>
                 
                 </table>
                  {/* <input type="submit" value="Add Record" /> */}
                  <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer",textAlign:"center"}}> Add Course </button>
    
    </>
  )
}
