import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import redfork_logo from "../../assets/images/redfork_logo.png"
import "../../assets/CssFiles/Navbar.css"

export default function Navbar({ loginedusername }) {
    const location = useLocation();
    const [openmenu, setopenmenu] = useState(false);
    const [isMobile, setismobile] = useState(() => window.matchMedia('(max-width:863px)').matches)
    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 863px)');
        const handleChange = (event) => {
            setismobile(event.matches);
        };
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    function handleresize() {
        const width = window.innerWidth;
        console.log(width);
    }
    handleresize();
    window.addEventListener("resize", handleresize);

    return (
        <div>
            <nav>
                <div className='leftlogo'>
                    <Link to={'/'}> <img src={redfork_logo} alt="redfork logo" /> </Link>
                </div>
                <ul className='rightlogo' style={isMobile ? openmenu ? {
                    zindex: "10",
                    left: "0%",
                    opacity: "1",
                    transition: "all ease-in-out 0.3s"
                } : {
                    zindex: "-1",
                    left: "-100%",
                    opacity: "0",
                    transition: "all ease-in-out 0.3s"
                } : {}
                }>
                    {
                        loginedusername != "" ?
                            <>
                                <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/" ? "2px solid red" : ""
                                }} to={"/"}>Home</Link></li>
                                {/* <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/about" ? "2px solid red" : ""
                                }} to={"/about"}>About</Link></li> */}
                                <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/menus" ? "2px solid red" : ""
                                }} to={"/menus"}>Menu</Link></li>
                                {/* <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/reservation" ? "2px solid red" : ""
                                }} to={"/reservation"}>Reservation</Link></li> */}
                                {/* <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/contact" ? "2px solid red" : ""
                                }} to={"/contact"}>Contact</Link></li> */}
                                <li onClick={() => setopenmenu(!openmenu)} ><Link to={'/profile'}>{loginedusername}</Link></li></> :
                            <>
                                <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/" ? "2px solid red" : ""
                                }} to={"/"}>Home</Link></li>
                                {/* <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/about" ? "2px solid red" : ""
                                }} to={"/about"}>About</Link></li> */}
                                <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/menus" ? "2px solid red" : ""
                                }} to={"/menus"}>Menu</Link></li>
                                {/* <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/reservation" ? "2px solid red" : ""
                                }} to={"/reservation"}>Reservation</Link></li> */}
                                {/* <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/contact" ? "2px solid red" : ""
                                }} to={"/contact"}>Contact</Link></li> */}
                                
                                <li onClick={() => setopenmenu(!openmenu)} ><Link style={{
                                    borderBottom: location.pathname === "/login" ? "2px solid red" : ""
                                }} to={"/login"}>Login</Link></li>
                            </>
                    }
                </ul>

                <div className="menuburger" style={isMobile ? {
                    display: "block"
                } : {
                    display: "none"
                }}>
                    <button className='menuicon' onClick={() => setopenmenu(!openmenu)} ><i class="fa-solid fa-bars-staggered"></i></button>
                </div>
            </nav >
        </div >
    )
}
