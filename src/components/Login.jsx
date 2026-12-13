import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../assets/CssFiles/Authentication.css"


export default function Login({ setloginedusername, setorders, setaddress, setwishlist, setcart }) {
    const [user, setuser] = useState(() => {
        const stored = JSON.parse(localStorage.getItem("registrationuser"))
        return Array.isArray(stored) ? stored : [];
    }
    );
    const navigate = useNavigate();

    // user login logic
    const [loginemail, Setloginemail] = useState("")
    const [loginpswd, Setloginpswd] = useState("")
    const [loginstatus, setloginstatus] = useState(false);
    const [errormsg, seterrormsg] = useState("");

    const handlelogin = () => {

        const founduser = user.find(data => data.useremail?.toLowerCase() === loginemail?.toLowerCase() && data.userpswd === loginpswd)
        if (founduser) {

            setloginstatus(true);
            navigate('/')
            setloginedusername(founduser.username)

            setorders(founduser.userorders)

            setaddress(founduser.useraddress)

            setwishlist(founduser.userlikes)

            setcart(founduser.cart)

        }
        else {
            seterrormsg("Invalid Credential of user ")
            console.log(founduser);
        }
    }


    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault();
                handlelogin();
            }}>
                <h1>Login Page {loginstatus ? `` : errormsg}</h1>
                <input type="email" placeholder='Enter email id ' value={loginemail} onChange={(e) => Setloginemail(e.target.value)
                } />
                <input type="password" placeholder='Enter password ' value={loginpswd} onChange={(e) => Setloginpswd(e.target.value)
                } />
                <button type='submit'>Login account</button>
                <button type='button' onClick={() => {
                    navigate('/registration')
                }}>Doesn't have any account ? register </button>
            </form>
        </>
    )
}
