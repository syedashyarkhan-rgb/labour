import  Axios  from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function UpdateTeam() {
        const [src,setSrc]=useState([])
        const [shareicon,setShareicon]=useState("")
        const [title,setTitle]=useState("")
        const [name,setName]=useState("")
        const [icon1,setIcon1]=useState("")
        const [icon2,setIcon2]=useState("")
        const [icon3,setIcon3]=useState("")

          const {id} = useParams();
    

    useEffect(()=>{
    Axios.get("http://localhost:3000/singleteam/"+id,
           {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`     
            }
          }
    )
    .then(res=> {
        // console.log(res.data)

        const data = res.data[0]; 

        setSrc(data.src)
        setShareicon(data.shareicon)
        setTitle(data.title)
        setName(data.name)
        setIcon1(data.icon1)
        setIcon2(data.icon2)
        setIcon3(data.icon3)
    })  
},[id])

   const add=(e)=>{
        e.preventDefault()
        
        const data = new FormData();
       
        data.append("pic",src[0]);
        data.append("shareicon",shareicon);
        data.append("title",title);
        data.append("name",name);
        data.append("icon1",icon1);
        data.append("icon2",icon2);
        data.append("icon3",icon3);
       
 
     Axios.put(`http://localhost:3000/updateteam/${id}`, data,    {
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
                         <th><label>SRC: </label></th><td><input type="file"   onChange={(e)=>{setSrc(e.target.files)}} /></td>
                     </tr>
                     <tr>
                         <th><label> ICON: </label></th><td><input type="text" value={shareicon}  onChange={(e)=>{setShareicon(e.target.value)}} /></td>
                     </tr>
                     <tr>
                         <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> NAME: </label></th><td><input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> ICON: </label></th><td><input type="text" value={icon1} onChange={(e)=>{setIcon1(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> ICON: </label></th><td><input type="text" value={icon2} onChange={(e)=>{setIcon2(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> ICON: </label></th><td><input type="text" value={icon3} onChange={(e)=>{setIcon3(e.target.value)}} /></td>
                    </tr>
                    
                   </tbody>
                 
                 </table>
                  {/* <input type="submit" value="Add Record" /> */}
                  <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer",textAlign:"center"}}> Add Course </button>
    
    </>
  )
}
