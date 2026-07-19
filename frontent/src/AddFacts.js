import  Axios  from 'axios'
import React, { useState } from 'react'

export default function AddFacts() {
    const [icon,setIcon]=useState("")
    const [number,setNumber]=useState("")
    const [name,setName]=useState("")

    const add=(e)=>{
        e.preventDefault()
        
        const data = new FormData();
       
        data.append("icon",icon);
        data.append("number",number);
        data.append("name",name);
 
     Axios.post("http://localhost:3000/addfacts",data,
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
                         <th><label>ICON: </label></th><td><input type="text" value={icon}  onChange={(e)=>{setIcon(e.target.value)}} /></td>
                     </tr>
                     <tr>
                         <th><label> NUMBER: </label></th><td><input type="text" value={number}  onChange={(e)=>{setNumber(e.target.value)}} /></td>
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
