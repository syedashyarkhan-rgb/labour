import Axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Updateabout() {
    const [pic, setPic] = useState([])
    const [img, setImg] = useState([])
    const [name, setName] = useState("")
    const [title, setTitle] = useState("")
    const [para, setPara] = useState("")
    const [number, setNumber] = useState("")
    const [para1, setPara1] = useState("")
    const [para2, setPara2] = useState("")
    const [word1, setWord1] = useState("")
    const [word2, setWord2] = useState("")
    const [word3, setWord3] = useState("")
    const [word4, setWord4] = useState("")
    const [word5, setWord5] = useState("")
    const [icon1, setIcon1] = useState("")
    const [emailname, setEmailname] = useState("")
    const [email, setEmail] = useState("")
    const [icon2, setIcon2] = useState("")
    const [callname, setCallname] = useState("")
    const [phone, setPhone] = useState("")


    const { id } = useParams();

    useEffect(() => {
        Axios.get("http://localhost:3000/singleabout/" + id,
               {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`     
            }
          }
        )
            .then(res => {
                // console.log(res.data)

                const data = res.data[0];

                setPic(data.src)
                setImg(data.pic)
                setName(data.name)
                setTitle(data.title)
                setPara(data.para)
                setNumber(data.number)
                setPara1(data.para1)
                setPara2(data.para2)
                setWord1(data.word1)
                setWord2(data.word2)
                setWord3(data.word3)
                setWord4(data.word4)
                setWord5(data.word5)
                setIcon1(data.icon1)
                setEmailname(data.emailname)
                setEmail(data.email)
                setIcon2(data.icon2)
                setCallname(data.callname)
                setPhone(data.pnumber)
            })
    }, [id])

    const add = (e) => {
        e.preventDefault()

        const data = new FormData();

        data.append("picture", pic[0]);
        data.append("img", img[0]);
        data.append("name", name);
        data.append("title", title);
        data.append("para", para);
        data.append("number", number);
        data.append("para1", para1);
        data.append("para2", para2);
        data.append("word1", word1);
        data.append("word2", word2);
        data.append("word3", word3);
        data.append("word4", word4);
        data.append("word5", word5);
        data.append("icon1", icon1);
        data.append("emailname", emailname);
        data.append("email", email);
        data.append("icon2", icon2);
        data.append("callname", callname);
        data.append("Pnumber", phone);

        Axios.put(`http://localhost:3000/updateabout/${id}`, data,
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
                    <h3 style={{ color: "white" }}>IMAGES</h3>
                    <tr>

                        <th><label>PICTURE: </label></th><td><input type="file" onChange={(e) => { setPic(e.target.files) }} /></td>
                    </tr>
                    <tr>
                        <th><label> IMG: </label></th><td><input type="file" onChange={(e) => { setImg(e.target.files) }} /></td>
                    </tr>
                    <tr>
                        <th><label> name: </label></th><td><input type="text" value={name} onChange={(e) => { setName(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e) => { setTitle(e.target.value) }} /></td>
                    </tr>
                    <tr>

                        <th><label> para: </label></th><td><input type="text" value={para} onChange={(e) => { setPara(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> NUMBER: </label></th><td><input type="text" value={number} onChange={(e) => { setNumber(e.target.value) }} /></td>
                    </tr>
                    <h3 style={{ color: "black" }}>PARAGRAPH</h3>
                    <tr>

                        <th><label> paragraph1: </label></th><td><input type="text" value={para1} onChange={(e) => { setPara1(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> paragraph2: </label></th><td><input type="text" value={para2} onChange={(e) => { setPara2(e.target.value) }} /></td>
                    </tr>
                    <h3 style={{ color: "black" }}>YEAR COUNT</h3>
                    <tr>

                        <th><label> WORD1: </label></th><td><input type="text" value={word1} onChange={(e) => { setWord1(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> WORD2: </label></th><td><input type="text" value={word2} onChange={(e) => { setWord2(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> WORD3: </label></th><td><input type="text" value={word3} onChange={(e) => { setWord3(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> WORD4: </label></th><td><input type="text" value={word4} onChange={(e) => { setWord4(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> WORD5: </label></th><td><input type="text" value={word5} onChange={(e) => { setWord5(e.target.value) }} /></td>
                    </tr>
                    <h3 style={{ color: "gold" }}>EMAIL</h3>
                    <tr>

                        <th><label> ICON1: </label></th><td><input type="text" value={icon1} onChange={(e) => { setIcon1(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> EMAILNAME: </label></th><td><input type="text" value={emailname} onChange={(e) => { setEmailname(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> EMAIL: </label></th><td><input type="text" value={email} onChange={(e) => { setEmail(e.target.value) }} /></td>
                    </tr>
                    <h3 style={{ color: "blue" }}>PHONE NUMBER</h3>
                    <tr>

                        <th><label> ICON2: </label></th><td><input type="text" value={icon2} onChange={(e) => { setIcon2(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> CALLNUMBER: </label></th><td><input type="text" value={callname} onChange={(e) => { setCallname(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> pHONE: </label></th><td><input type="text" value={phone} onChange={(e) => { setPhone(e.target.value) }} /></td>
                    </tr>


                </tbody>

            </table>
            {/* <input type="submit" value="Add Record" /> */}
            <button onClick={add} style={{ width: "130px", height: "40px", color: "white", backgroundColor: "blueviolet", cursor: "pointer", textAlign: "center" }}> Add Course </button>

        </>
    )
}
