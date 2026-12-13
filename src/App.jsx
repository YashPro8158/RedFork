import { useState, useRef, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Menus from './components/Menus'
import Reservation from './components/Reservation'
import Contact from './components/Contact'
import Registration from './components/Registration'
import Navbar from './components/Reusable/Navbar'
import Login from './components/login'
import Profile from './components/Profile'
import Orders from './components/Profile_components/Orders'
import Wishlisht from './components/Profile_components/Wishlisht'
import Address from './components/Profile_components/Address'
import Settings from './components/Profile_components/Settings'
import { useNavigate } from 'react-router-dom'

function App() {
  const [loginedusername, setloginedusername] = useState("");
  const [userwishlist, setwishlist] = useState([]);
  return (
    <>
      <Navbar loginedusername={loginedusername} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Menus" element={<Menus />} />
        <Route path="/Reservation" element={<Reservation />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login setloginedusername={setloginedusername} setwishlist={setwishlist} />} />
        <Route path="/Profile" element={<Profile loginedusername={loginedusername} />} >
          <Route index element={<Wishlisht userwishlist={userwishlist} />} />
          <Route path="setting" element={<Settings />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
