import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './Home';
import PopularAbout from './PopularAbout';
import PopularServices from './PopularServices';
import PopularProject from './PopularProject';
import Popularfeature from './Popularfeature';
import PopularTeam from './PopularTeam';
import PopularTestimonial from './PopularTestimonial';
import Contact from './Contact';
import AddCarousel from './AddCarousel';
import Addfeature from './Addfeature';
import AddAbout from './AddAbout';
import AddFacts from './AddFacts';
import Addservice from './Addservice';
import Addproject from './Addproject';
import Addteam from './Addteam';
import AddTestimonial from './AddTestimonial';
import Tablecar from './Tablecar';
import Tablecarousel1 from './Tablecarousel1';
import Tableabout from './Tableabout';
import Tablefacts from './Tablefacts';
import Tablefeature from './Tablefeature';
import Tableservices from './Tableservices';
import Tableproject from './Tableproject';
import Tableteam from './Tableteam';
import TableTestimonial from './TableTestimonial';
import AddCarousel2 from './AddCarousel2';
import Tablecontact from './Tablecontact';
import Updatecar from './Updatecar';
import Updatecarouse2 from './Updatecarouse2';
import Updateabout from './Updateabout';
import Updatefacts from './Updatefacts';
import Updatefeature from './Updatefeature';
import Updateservice from './Updateservice';
import Updateproject from './Updateproject';
import UpdateTeam from './UpdateTeam';
import UpdateTestimonial from './UpdateTestimonial';
import AddContact from './AddContact';
import Updatecontact from './Updatecontact';
import UserRegister from './UserRegister';
import Login from './Login';
import { AuthProvider } from './AuthContext';
import ProtectedRoutes from './ProtectedRoutes';
import Dashboard from './Dashboard';
import Admin from './Admin';
import User from './User';




function App() {
  return (
    <>
    {/* <Home/> */}
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/home" element={<Home/>} ></Route>
        <Route path="/" element={<Home/>} ></Route>
        <Route path="/about" element={<PopularAbout/>} ></Route>
        <Route path="/service" element={<PopularServices/>} ></Route>
        <Route path="/project" element={<PopularProject/>} ></Route>
        <Route path="/feature" element={<Popularfeature/>} ></Route>
        <Route path="/team" element={<PopularTeam/>} ></Route>
        <Route path="/testimonial" element={<PopularTestimonial/>} ></Route>
        <Route path="/contact" element={<Contact/>} ></Route>
          
        <Route path="/register" element={<UserRegister/>} ></Route>
        <Route path="/login" element={<Login/>} ></Route>


          <Route element={<ProtectedRoutes />}>
          {/* <Route path="/dashboard" element={<Dashboard/>} ></Route> */}
          <Route path="/dashboard" element={<Dashboard/>} ></Route>
          <Route path="/admin" element={<Admin/>} ></Route>
        <Route path="/addcarousel" element={<AddCarousel/>} ></Route>
        <Route path="/addcarouse2" element={<AddCarousel2/>} ></Route>
         <Route path="/addabout" element={<AddAbout/>} ></Route>
         <Route path="/addfacts" element={<AddFacts/>} ></Route>
        <Route path="/addfeature" element={<Addfeature/>} ></Route>
        <Route path="/addservice" element={<Addservice/>} ></Route>
        <Route path="/addproject" element={<Addproject/>} ></Route>
        <Route path="/addteam" element={<Addteam/>} ></Route>
        <Route path="/addtest" element={<AddTestimonial/>} ></Route>
        <Route path="/addcontact" element={<AddContact/>} ></Route>


        <Route path="/tcarousel" element={<Tablecar/>} ></Route>
        <Route path="/tcarousel2" element={<Tablecarousel1/>} ></Route>
        <Route path="/tabout" element={<Tableabout/>} ></Route>
        <Route path="/tfact" element={<Tablefacts/>} ></Route>
        <Route path="/tfeature" element={<Tablefeature/>} ></Route>
        <Route path="/tservice" element={<Tableservices/>} ></Route>
        <Route path="/tproject" element={<Tableproject/>} ></Route>
        <Route path="/tteam" element={<Tableteam/>} ></Route>
        <Route path="/tabletest" element={<TableTestimonial/>} ></Route>
        <Route path="/tablecontact" element={<Tablecontact/>} ></Route>
        <Route path="/user" element={<User/>} ></Route>
       

        <Route path="/singlecarousel/:id?" element={<Updatecar />} />
        <Route path="/singlecarousel2/:id?" element={<Updatecarouse2 />} />
        <Route path="/singleabout/:id?" element={<Updateabout />} />
        <Route path="/singlefacts/:id?" element={<Updatefacts />} />
        <Route path="/singlefeature/:id?" element={<Updatefeature />} />
        <Route path="/singleservice/:id?" element={<Updateservice />} />
        <Route path="/singleproject/:id?" element={<Updateproject />} />
        <Route path="/singleteam/:id?" element={<UpdateTeam />} />
        <Route path="/singletestimonial/:id?" element={<UpdateTestimonial />} />
        <Route path="/singlecontact/:id?" element={<Updatecontact />} />

       </Route>
             

      </Routes>
    </Router>
    </AuthProvider>
    </>
    );
}

export default App;
