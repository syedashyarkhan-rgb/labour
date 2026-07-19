var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var cors=require('cors')
var mysql = require("mysql");
var fileUpload = require("express-fileupload");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifyToken = require("./middleware/verifyToken");
const isAdmin = require("./middleware/isAdmin");
require("dotenv").config();





var app = express();



app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors());
app.use(fileUpload());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});


db.connect((err) => {
  if (err) {
      throw err;
  }
  console.log('MySql Connected...');
});


//POST API ////////////////////////////////////////////////

// CAROUSEL////////////////////////////////////////////////////
app.post("/addcarousel", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.picture;
  var pic = targetpic.name;
  
  var name = req.body.name;
  var heading = req.body.heading;
  var button = req.body.button;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

  db.query("insert into  carousel (src,name,heading,button) values (?,?,?,?)",[pic,name,heading,button],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});
/////////////////////////////////////////////

///////////CAROUSEL2///////////////////////////////
app.post("/addcarousel2", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.picture;
  var pic = targetpic.name;
  
  var name = req.body.name;
  var heading = req.body.heading;
  var button = req.body.button;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

  db.query("insert into  carousel2 (src,name,heading,button) values (?,?,?,?)",[pic,name,heading,button],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});









////////////////////////////////////////////////////////


//////////ABOUT///////////////////////////////////////
app.post("/addabout", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.picture;
  var picture = targetpic.name;

  var targetimg = req.files.img;
  var img = targetimg.name;
  
  var name = req.body.name;
  var title = req.body.title;
  var para = req.body.para;
  var number = req.body.number;
  var para1 = req.body.para1;
  var para2 = req.body.para2;
  var word1 = req.body.word1;
  var word2 = req.body.word2;
  var word3 = req.body.word3;
  var word4 = req.body.word4;
  var word5 = req.body.word5;
  var icon1 = req.body.icon1;
  var emailname = req.body.emailname;
  var email = req.body.email;
  var icon2 = req.body.icon2;
  var callname = req.body.callname;
  var Pnumber = req.body.Pnumber;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",picture);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainimg = path.join(__dirname,"../frontend","public","images",img);
  targetimg.mv(Mainimg,(err)=>{
    if(err)
      console.log(err);
  
  })

  db.query("insert into  about (src,pic,name,title,para,number,para1,para2,words1,words2,words3,words4,words5,icon1,emailname,email,icon2,callname,Pnumber) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",[picture,img,name,title,para,number,para1,para2,word1,word2,word3,word4,word5,icon1,emailname,email,icon2,callname,Pnumber],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});


/////////////////////END///////////////////////////////

//FACTS ////////////////////////////////////////////////
app.post("/addfacts", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  
  var icon = req.body.icon;
  var number = req.body.number;
  var name = req.body.name;
  
 
  

  

  db.query("insert into  facts (icon,number,name) values (?,?,?)",[icon,number,name],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});

////////////////////////////////////////////////////////
////////////ADDFEATURE/////////////////////////////////
app.post("/addfeature", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.picture;
  var pic = targetpic.name;
  
   var icon = req.body.icon;
  var name = req.body.name;
  var heading = req.body.heading;
  var para = req.body.para;
  var icon1 = req.body.icon1;
  var title1 = req.body.title1;
  var paragraph1 = req.body.paragraph1;
  var icon2 = req.body.icon2;
  var title2 = req.body.title2;
  var paragraph2 = req.body.paragraph2;
  var icon3 = req.body.icon3;
  var title3 = req.body.title3;
  var paragraph3 = req.body.paragraph3;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  

  db.query("insert into  feature (src,icon,name,heading,para,icon1,title1,paragraph1,icon2,title2,paragraph2,icon3,title3,paragraph3) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",[pic,icon,name,heading,para,icon1,title1,paragraph1,icon2,title2,paragraph2,icon3,title3,paragraph3],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});
///////END//////////////////////////////////////////////

////////start services /////////////////////////////////
app.post("/service", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.pic;
  var pic = targetpic.name;

  var targetimg = req.files.img;
  var img = targetimg.name;
  
  var title = req.body.title;
  var para = req.body.para;
  var button = req.body.button;
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainimg = path.join(__dirname,"../frontend","public","images",img);
  targetimg.mv(Mainimg,(err)=>{
    if(err)
      console.log(err);
  
  })

  db.query("insert into  service (src,pic,title,para,button) values (?,?,?,?,?)",[pic,img,title,para,button],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});


//////////////end ///////////////////////////////////////

//////////START PROJECT ////////////////////////////////
app.post("/addproject", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.pic;
  var pic = targetpic.name;

  var title = req.body.title;
 
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
 
  db.query("insert into  project (src,title) values (?,?)",[pic,title],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});
///END///////////////////////////////////////

////////START TEAM .///////////////////////////////
app.post("/addteam", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.pic;
  var pic = targetpic.name;

  var shareicon = req.body.shareicon;
  var title = req.body.title;
  var name = req.body.name;
  var icon1 = req.body.icon1;
  var icon2 = req.body.icon2;
  var icon3 = req.body.icon3;
 
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
 
  db.query("insert into  team (src,shareicon,title,name,icon1,icon2,icon3) values (?,?,?,?,?,?,?)",[pic,shareicon,title,name,icon1,icon2,icon3],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});
/////////////////////////////////////////end //////////////////////////
//////////////////////////testimonial ////////////////////////////
app.post("/addtest", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  var targetpic = req.files.picture;
  var pic = targetpic.name;

  var para = req.body.para;
  var title = req.body.title;
  var name = req.body.name;
 
 
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
 
  db.query("insert into  testimonial (src,para,title,name) values (?,?,?,?)",[pic,para,title,name],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});

/////////////////////////////////////contact ///////////////////////
app.post("/addcontact", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working"); 
  

  var icon = req.body.icon;
  var name = req.body.name;
  var number = req.body.number;
  var numbers = req.body.numbers;
  var button = req.body.button;
 
 
  
 
  

 
  db.query("insert into  contact (icon,name,number,numbers,button) values (?,?,?,?,?)",[icon,name,number,numbers,button],(err,result)=>{
    if(err)
    {
      console.log(err)
    }
    console.log(result)
  });


});














/////////////////////////END      //////////////////////////////////////

///////////////////////////////////////////////////////////

// CARPOSEL //////////////////////////////////////////
app.get("/carousel", (req,res)=>{
  db.query("select * FROM carousel", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});

////////////////////////////delete ////////////////////////
app.delete("/delcarousel/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from carousel where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});

///////////////////////////update //////////////////////
app.get("/singlecarousel/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from carousel where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

    app.put("/updatecarousel/:id", verifyToken, isAdmin,(req,res)=>{

     const id = req.params.id;
      var targetpic = req.files.picture;
      var pic = targetpic.name;
      var name = req.body.name;
      var heading = req.body.heading;
      var button = req.body.button;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

db.query("UPDATE carousel SET src = ?, name = ?, heading = ?, button=?  where id = ?",[pic,name,heading,button,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });


///////////////////CAROUSEL2/////////////////////////

app.get("/carousel2", (req,res)=>{
  db.query("select * FROM carousel2", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
////////////////////////////delete ////////////////////
app.delete("/delcarousel2/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from carousel2 where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});
////////////////////////update //////////////////////////
app.get("/singlecarousel2/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from carousel2 where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

    app.put("/updatecarouse2/:id", verifyToken, isAdmin,(req,res)=>{

     const id = req.params.id;
      var targetpic = req.files.picture;
      var pic = targetpic.name;
      var name = req.body.name;
      var heading = req.body.heading;
      var button = req.body.button;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

db.query("UPDATE carousel2 SET src = ?, name = ?, heading = ?, button=?  where id = ?",[pic,name,heading,button,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });


//END    ///////////////////////////////////////

/////ABOUT //////////////////////////////////////
app.get("/about", (req,res)=>{
  db.query("select * FROM about", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
///////////////////////////////delete ////////////////////////
app.delete("/delabout/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from about where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});

///////////////////////////////////update /////////////////////////////
app.get("/singleabout/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from about where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

app.put("/updateabout/:id", verifyToken, isAdmin,(req,res)=>{
     const id = req.params.id;
    var targetpic = req.files.picture;
  var picture = targetpic.name;

  var targetimg = req.files.img;
  var img = targetimg.name;
  
  var name = req.body.name;
  var title = req.body.title;
  var para = req.body.para;
  var number = req.body.number;
  var para1 = req.body.para1;
  var para2 = req.body.para2;
  var word1 = req.body.word1;
  var word2 = req.body.word2;
  var word3 = req.body.word3;
  var word4 = req.body.word4;
  var word5 = req.body.word5;
  var icon1 = req.body.icon1;
  var emailname = req.body.emailname;
  var email = req.body.email;
  var icon2 = req.body.icon2;
  var callname = req.body.callname;
  var Pnumber = req.body.Pnumber;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",picture);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainimg = path.join(__dirname,"../frontend","public","images",img);
  targetimg.mv(Mainimg,(err)=>{
    if(err)
      console.log(err);
  
  })

db.query("UPDATE about SET src = ?, pic = ?, name = ?, title=?, para = ?, number = ?, para1 = ?, para2 = ?, word1 = ?, word2 = ?,word3 = ?, word4 = ?, word5 = ?, icon1 = ?, emailname = ?, email = ?, icon2 = ?, callname = ?, pnumber = ?  where id = ?",[picture,img,name,title,para,number,para1,para2,word1,word2,word3,word4,word5,icon1,emailname,email,icon2,callname,Pnumber,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });



//////////////////////////////////////////////
// FACTS ////////////////////////////////////
app.get("/facts", (req,res)=>{
  db.query("select * FROM facts", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
/////////////////////delete /////////////////////
app.delete("/delfacts/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from facts where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});

/////////////////////////update /////////////////////
app.get("/singlefacts/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from facts where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });


 app.put("/updatefacts/:id", verifyToken, isAdmin,(req,res)=>{

     const id = req.params.id;
     var icon = req.body.icon;
  var number = req.body.number;
  var name = req.body.name;
  
    

db.query("UPDATE facts SET icon = ?, number = ?, name = ?  where id = ?",[icon,number,name,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });   

//////////////////////////////////////////////////

// /////FEATURE ////////////////////////////////////
app.get("/feature", (req,res)=>{
  db.query("select * FROM feature", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
//////////////////////////delete ///////////////////
app.delete("/delfeature/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from feature where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});
//////////////////update //////////////////////
app.get("/singlefeature/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from feature where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });


 app.put("/updatefeature/:id", verifyToken, isAdmin,(req,res)=>{
  const id = req.params.id;
  var targetpic = req.files.picture;
  var pic = targetpic.name;
  
  var icon = req.body.icon;
  var name = req.body.name;
  var heading = req.body.heading;
  var para = req.body.para;
  var icon1 = req.body.icon1;
  var title1 = req.body.title1;
  var paragraph1 = req.body.paragraph1;
  var icon2 = req.body.icon2;
  var title2 = req.body.title2;
  var paragraph2 = req.body.paragraph2;
  var icon3 = req.body.icon3;
  var title3 = req.body.title3;
  var paragraph3 = req.body.paragraph3;
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


db.query("UPDATE feature SET src = ?, icon = ?, name = ?, heading=?, para = ?, icon1 = ?, title1 = ?, paragraph1 = ?, icon2 = ?, title2 = ?,paragraph2 = ?, icon3 = ?, title3 = ?, paragraph3 = ?  where id = ?",[pic,icon,name,heading,para,icon1,title1,paragraph1,icon2,title2,paragraph2,icon3,title3,paragraph3,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });
   

/////////////////////////////////////////////

//SERVICES///////////////////////////////////////
app.get("/service", (req,res)=>{
  db.query("select * FROM service", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});

app.get("/service1", (req,res)=>{
  db.query("select * FROM service limit 3", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
 ///////////////////////////delete /////////////////
 app.delete("/delservice/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from service where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});

////////////////////////////update ///////////////////////
app.get("/singleservice/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from service where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

app.put("/updateservice/:id", verifyToken, isAdmin,(req,res)=>{
    const id = req.params.id;
  var targetpic = req.files.pic;
  var pic = targetpic.name;

  var targetimg = req.files.img;
  var img = targetimg.name;
  
  var title = req.body.title;
  var para = req.body.para;
  var button = req.body.button;
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainimg = path.join(__dirname,"../frontend","public","images",img);
  targetimg.mv(Mainimg,(err)=>{
    if(err)
      console.log(err);
  
  })
    

db.query("UPDATE service SET src = ?, pic = ?, title = ?, para = ? , button =?  where id = ?",[pic,img,title,para,button,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });   

/////////////////////////////////////////////////

///////PROJECT////////////////
app.get("/project", (req,res)=>{
  db.query("select * FROM project", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
////////////////////////////delete ///////////////////////
app.delete("/delproject/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from project where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});
////////////////////////update /////////////////////
app.get("/singleproject/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from project where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

 app.put("/updateproject/:id", verifyToken, isAdmin,(req,res)=>{
    const id = req.params.id;
    var targetpic = req.files.pic;
    var pic = targetpic.name;

    var title = req.body.title;
 
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
    

db.query("UPDATE project SET src = ?, title = ? where id = ?",[pic,title,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });   
////////////////////////////////////////

////////TEAM//////////////////////////
app.get("/team", (req,res)=>{
  db.query("select * FROM team limit 3", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
app.get("/team1", (req,res)=>{
  db.query("select * FROM team", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
///////////////////////////delete ///////////////////
app.delete("/delteam/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from team where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});
///////////////////////update ////////////////////////
app.get("/singleteam/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from team where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

app.put("/updateteam/:id", verifyToken, isAdmin,(req,res)=>{
    const id = req.params.id;
    var targetpic = req.files.pic;
  var pic = targetpic.name;

  var shareicon = req.body.shareicon;
  var title = req.body.title;
  var name = req.body.name;
  var icon1 = req.body.icon1;
  var icon2 = req.body.icon2;
  var icon3 = req.body.icon3;
 
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
    

db.query("UPDATE team SET src = ?, shareicon = ?, title = ?, name = ?, icon1= ?, icon2= ?, icon3= ? where id = ?",[pic,shareicon,title,name,icon1,icon2,icon3,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });       

// ///////////////////////////////////////////
// /////////testimonails///////////////////
app.get("/testimonial", (req,res)=>{
  db.query("select * FROM testimonial", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});

/////////////////delete ///////////////////////
app.delete("/deltestimonial/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from testimonial where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});
////////////////////update ////////////////////////
app.get("/singletestimonial/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from testimonial where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });

app.put("/updatetestimonial/:id", verifyToken, isAdmin,(req,res)=>{
    const id = req.params.id;
    var targetpic = req.files.picture;
    var pic = targetpic.name;

    var para = req.body.para;
    var title = req.body.title;
    var name = req.body.name;
 
 
  
 
  

  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);
  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

db.query("UPDATE testimonial SET src = ?, para = ?, title = ?, name = ? where id = ?",[pic,para,title,name,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });        

// /////////////////////////////////////////


// //////////////////CONTACT/////////////////
app.get("/contact", (req,res)=>{
  db.query("select * FROM contact", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
////////////////////delete ////////////////
app.delete("/delcontact/:ind", verifyToken, isAdmin,(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from contact where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});
//////////////update ////////////////////////////////
app.get("/singlecontact/:id", verifyToken, isAdmin,(req,res)=>{

  const id = req.params.id;
  console.log(id);
  
  db.query("select * from contact where id = ?",id, (err,result)=>{
      if(err) 
      {
        console.log("It's an Error")
        console.log(err)
      }
      console.log("OK") 
     console.log(result)
     res.send(result)
    //  return res.json(result);
      });
    });
app.put("/updatecontact/:id", verifyToken, isAdmin,(req,res)=>{
  const id = req.params.id;
    
  var icon = req.body.icon;
  var name = req.body.name;
  var number = req.body.number;
  var numbers = req.body.numbers;
  var button = req.body.button;
    

db.query("UPDATE contact SET icon = ?, name = ?, number = ?, numbers = ?, button= ? where id = ?",[icon,name,number,numbers,button,id], (err,result)=>{
    if(err) 
    {
      console.log(err)
    } 
    console.log(result)
    return res.json({updated: true})
    });
  });
  
  

  // user //////////////////////////////////////////
app.get("/user", (req,res)=>{
  db.query("select * FROM account", (err,result)=>{
    console.log(result);
      if(err) {
        //console.log(result);
        console.log(err);
      } 
  res.send(JSON.stringify(result));
  });   
});
// delete /////////////////////////////
app.delete("/deluser/:ind", (req,res)=>{
  const id=req.params.ind;
  console.log(id);
  db.query("delete from account where id=?",id,(err,result)=>{
    if(err)
    {
      console.log(err);
    }
    else
    {
      console.log("No Problem here");
    }
  });
});


/////////////////////////////////REGISTER  API/..///////////////////////////////////////
// app.post("/userregister", (req, res) => {

//     const { name, email, password } = req.body;

//     const sql = "INSERT INTO account (name, email, password) VALUES (?, ?, ?)";

//     db.query(sql, [name, email, password], (err, result) => {

//         if (err) {
//             return res.json({
//                 success: false,
//                 message: "Register Failed"
//             });
//         }

//         res.json({
//             success: true,
//             message: "Register Success"
//         });

//     });

// });

app.post("/userregister", (req, res) => {

    const { name, email, password } = req.body;

    bcrypt.hash(password, 10, (err, hash) => {

        if (err) {
            return res.json({
                success: false,
                message: "Password Hash Error"
            });
        }

        const sql = "INSERT INTO account (name, email, password,role) VALUES (?, ?, ?,?)";

        db.query(sql, [name, email, hash,"user"], (err, result) => {

            if (err) {
                return res.json({
                    success: false,
                    message: "Register Failed"
                });
            }

            res.json({
                success: true,
                message: "Register Success"
            });

        });

    });

});

//////////////////////////////LOGIN API //////////////////////////////////////
// app.post("/login", (req, res) => {

//     const { name, password,email } = req.body;
    

//     const sql = "SELECT * FROM account WHERE name=? AND password=? AND email=? ";

//     db.query(sql, [name, password,email], (err, result) => {

//         if (err) {
//             return res.json({
//                 success: false,
//                 message: "Server Error"
//             });
//         }

//         if (result.length > 0) {

//             res.json({
//                 success: true,
//                 message: "Login Success",
//                 user: result[0]
//             });

//         } else {

//             res.json({
//                 success: false,
//                 message: "Wrong Name Password or email"
//             });

//         }

//     });

// });
app.post("/login", (req, res) => {

    const { name, email, password } = req.body;

    const sql = "SELECT * FROM account WHERE name=? AND email=?";

    db.query(sql, [name, email], (err, result) => {

        if (err) {
            return res.json({
                success: false,
                message: "Server Error"
            });
        }

        if (result.length === 0) {
            return res.json({
                success: false,
                message: "User Not Found"
            });
        }

        bcrypt.compare(password, result[0].password, (err, same) => {

            if (err) {
                return res.json({
                    success: false,
                    message: "Compare Error"
                });
            }

            if (same) {

                // JWT Token Generate
                const token = jwt.sign(
                    {
                        id: result[0].id,
                        name: result[0].name,
                        email: result[0].email,
                        role: result[0].role
                    },
                    process.env.JWT_SECRET,
                    {
                        expiresIn: "1d"
                    }
                );

                res.json({
                    success: true,
                    message: "Login Success",
                    token,
                    role: result[0].role
                    // user: result[0]
                    
                });

            } else {

                res.json({
                    success: false,
                    message: "Wrong Password"
                });

            }

        });

    });

});



module.exports = app;
