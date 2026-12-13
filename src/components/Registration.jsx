import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "../assets/CssFiles/Authentication.css"
export default function Registration() {
    const navigate = useNavigate();
    const [existingusers, setexistingusers] = useState(() => {
        const data = JSON.parse(localStorage.getItem("registrationuser"));
        return Array.isArray(data) ? data : [];
    });
    const [regotp, setregotp] = useState("")
    const [registrationotp, setregistrationotp] = useState(Math.floor(Math.random() * (1000000 - 100000 + 1)) + 100000);
    const [checkpswd, setcheckpswd] = useState(false);
    const [otpsent, setotpsent] = useState(false);
    const [errormsg, seterrormsg] = useState("");
    const [formdata, setformdata] = useState({
        regname: "",
        regemail: "",
        regpswd: "",
        cpswd: ""
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setformdata((prevData) => ({
            ...prevData, // Keep existing values
            [name]: value, // Update only the changed field
        }));
    };

    // user registration logic 
    const handleregistration = () => {
        // 4. Verifying the otp input is not blank
        if (regotp != "") {
            // 5. Verifying that entered otp is matched with the sent otp
            if (Number(registrationotp) === Number(regotp)) {
                const userdata = {
                    username: formdata.regname,
                    useremail: formdata.regemail,
                    userpswd: formdata.regpswd,
                    userlikes: []
                }
                const updatedusers = [...existingusers, userdata]
                setexistingusers(updatedusers);
                localStorage.setItem("registrationuser", JSON.stringify(updatedusers))
                seterrormsg("Registration Done ✅")
            }

            else if (Number(registrationotp) != Number(regotp)) {
                seterrormsg("Invalid Otp ❌")
            }
        } else {
            seterrormsg("pls enter otp to verify your account !")

        }
    }

    const handleproceed = () => {
        // 1. Verifying that all form has its input
        if (formdata.regname != "" && formdata.regemail != "" && formdata.regpswd != "" && formdata.cpswd != "") {
            // 2. Verifying that both password match 
            if (formdata.regpswd === formdata.cpswd) {
                // 3. Verifying user already registered or not 
                const founduser = existingusers.find(userdata => userdata.useremail == formdata.regemail);
                if (founduser) {
                    seterrormsg("User Already Register pls login")
                }
                else {
                    console.log(registrationotp);
                    setcheckpswd(true);
                    seterrormsg("Otp Sent ✅")
                    setotpsent(true);
                }
            }
            else {
                seterrormsg("Confirm password not matched !")
            }
        }
        else {
            seterrormsg("Something is Missing in form !")
        }
    }

    return (
        <div>

            <form onSubmit={(e) => {
                e.preventDefault();
                handleregistration();
            }}>
                <h1>Registration Page {errormsg}</h1>
                <input type="text" placeholder='Enter Your name ' value={formdata.regname} name="regname" onChange={handleChange} />
                <input type="email" placeholder='Enter registration email id ' value={formdata.regemail} name="regemail" onChange={handleChange} />
                <input type="password" placeholder='Enter password ' value={formdata.regpswd} name="regpswd" onChange={handleChange} />
                <input type="password" placeholder='Enter confirm password ' value={formdata.cpswd} name="cpswd" onChange={handleChange} />

                {checkpswd ? <input type="number" placeholder='Enter OTP ' value={regotp} onChange={(e) => setregotp(e.target.value)
                } /> : ""}
                {/* {
                    otpsent && (
                        <button onClick={() => setregistrationotp(Math.floor(Math.random() * (1000000 - 100000 + 1)) + 1)}> Resent OTP</button>

                    )
                } */}
                {otpsent == false ? <button type='button' onClick={handleproceed}>Proceed</button> : <button type='submit'>Register Account</button>}
                <button type='button' onClick={() => {
                    navigate('/login')
                }}>Already have an account ? Login </button>
            </form>
        </div>
    )
}
