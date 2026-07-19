import React, { useState } from 'react'
import Axios from 'axios';

export default function AddTestimonial() {
    const[src,setSrc]=useState([]);
    const[para,setPara]=useState("")
    const[title,setTitle]=useState("")
    const[name,setName]=useState("")
     const add=(e)=>{
        e.preventDefault()
        
        const data = new FormData();
       
        data.append("picture",src[0]);
        data.append("para",para);
        data.append("title",title);
        data.append("name",name);
 
     Axios.post("http://localhost:3000/addtest",data,
           {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`     
            }
          }
       )
        .then(response => {console.log(response.data)})
        .catch(err => {console.log(err)});
    }
  return (
  <> 
   <table>
                   <tbody>
                     <tr>
                         <th><label>SRC: </label></th><td><input type="file"   onChange={(e)=>{setSrc(e.target.files)}} /></td>
                     </tr>
                     <tr>
                         <th><label> paragraph: </label></th><td><input type="text" value={para}  onChange={(e)=>{setPara(e.target.value)}} /></td>
                     </tr>
                     <tr>
                         <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> NAME: </label></th><td><input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} /></td>
                    </tr>
                    
                   </tbody>
                 
                 </table>
                  {/* <input type="submit" value="Add Record" /> */}
                  <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer",textAlign:"center"}}> Add Course </button>
  
  </>
  )
}
