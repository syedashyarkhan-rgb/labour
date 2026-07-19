import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updateservice() {
     const [pic,setPic]=useState([]);
        const [img,setImg]=useState([]);
        const [title,setTitle]=useState("");
        const [para,setPara]=useState("");
        const [button,setButton]=useState("");

         const {id} = useParams();
    

    useEffect(()=>{
    Axios.get("http://localhost:3000/singleservice/"+id,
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
        setImg(data.pic)
        setTitle(data.title)
        setPara(data.para)
        setButton(data.button)
    })  
},[id])

         const add=(e)=>{
        e.preventDefault()
        
        const data = new FormData();
       
        data.append("pic",pic[0]);
        data.append("img",img[0]);
        data.append("title",title);
        data.append("para",para);
        data.append("button",button);
 
     Axios.put(`http://localhost:3000/updateservice/${id}`, data,    {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`     
            }
          })
    .then(res => console.log(res.data))
    .catch(err => console.log(err));
    }
    
  return (
    <>
      <table>
                   <tbody>
                     <tr>
                         <th><label>PICTURE: </label></th><td><input type="file"   onChange={(e)=>{setPic(e.target.files)}} /></td>
                     </tr>
                     <tr>
                         <th><label> IMAGE: </label></th><td><input type="file"  onChange={(e)=>{setImg(e.target.files)}} /></td>
                     </tr>
                     <tr>
                         <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> PARA: </label></th><td><input type="text" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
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
