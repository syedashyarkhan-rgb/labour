import  Axios  from 'axios'
import React, { useState } from 'react'

export default function Addfeature() {
    const [pic,setPic]=useState([])
    const [icon,setIcon]=useState("")
    const [name,setNmae]=useState("")
    const [heading,SetHeading]=useState("")
    const [para,setPara]=useState("")
    const [Icon1,setIcon1]=useState("")
    const [title1,setTitle1]=useState("")
    const [paragraph1,setParagraph1]=useState("")
    const [Icon2,setIcon2]=useState("")
    const [title2,setTitle2]=useState("")
    const [paragraph2,setParagraph2]=useState("")
    const [Icon3,setIcon3]=useState("")
    const [title3,setTitle3]=useState("")
    const [paragraph3,setParagraph3]=useState("")

      const add=(e)=>{
            e.preventDefault()
            
            const data = new FormData();
           
            data.append("picture",pic[0]);
            data.append("icon",icon);
            data.append("name",name);
            data.append("heading",heading);
            data.append("para",para);
            data.append("icon1",Icon1);
            data.append("title1",title1);
            data.append("paragraph1",paragraph1);
            data.append("icon2",Icon2);
            data.append("title2",title2);
            data.append("paragraph2",paragraph2);
            data.append("icon3",Icon3);
            data.append("title3",title3);
            data.append("paragraph3",paragraph3);
           
           
            
         Axios.post("http://localhost:3000/addfeature",data,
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
                         <th><label>IMG: </label></th><td><input type="file"  onChange={(e)=>{setPic(e.target.files)}} /></td>
                     </tr>
                     <tr>
                         <th><label> icon: </label></th><td><input type="text" value={icon}  onChange={(e)=>{setIcon(e.target.value)}} /></td>
                     </tr>
                     <tr>
                         <th><label> name: </label></th><td><input type="text" value={name} onChange={(e)=>{setNmae(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> heading: </label></th><td><input type="text" value={heading} onChange={(e)=>{SetHeading(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> para: </label></th><td><input type="text" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> icon1: </label></th><td><input type="text" value={Icon1} onChange={(e)=>{setIcon1(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> title1: </label></th><td><input type="text" value={title1} onChange={(e)=>{setTitle1(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> paragraph1: </label></th><td><input type="text" value={paragraph1} onChange={(e)=>{setParagraph1(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> icon2: </label></th><td><input type="text" value={Icon2} onChange={(e)=>{setIcon2(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> title2: </label></th><td><input type="text" value={title2} onChange={(e)=>{setTitle2(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> paragraph2: </label></th><td><input type="text" value={paragraph2} onChange={(e)=>{setParagraph2(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> icon3: </label></th><td><input type="text" value={Icon3} onChange={(e)=>{setIcon3(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> title3: </label></th><td><input type="text" value={title3} onChange={(e)=>{setTitle3(e.target.value)}} /></td>
                    </tr>
                     <tr>
                         <th><label> paragraph3: </label></th><td><input type="text" value={paragraph3} onChange={(e)=>{setParagraph3(e.target.value)}} /></td>
                    </tr>

                    
                    
                     
                      

                   </tbody>
                 
                 </table>
                  {/* <input type="submit" value="Add Record" /> */}
                  <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer",textAlign:"center"}}> Add Course </button>
   
   </>
  )
}
