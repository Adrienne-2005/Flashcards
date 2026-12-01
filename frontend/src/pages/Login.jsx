import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom";

export default function Login() {
    const [EmailInput, setEmailInput] = useState("");
    const [PasswordInput, setPasswordInput] = useState("");
    const home = useNavigate();

    function LoginData(event) {
        event.preventDefault();

        if (EmailInput === "" || PasswordInput === "") {
            console.log("INVALID DATA :: Email and Password are required!")
            return
        }

        console.log("SYSTEM :: Login successful!")
        home("/");
    }

    return (
        <>  
            <section className="container mx-auto justify-center">
                <div className=" m-10">
                    <h1 className="font-bold text-2xl py-5">Login</h1>

                    <form action="" method="get" onSubmit={LoginData} className="grid grid-cols-1 mx-5 gap-2" noValidate>
                        <label htmlFor="login-email" className="">Email</label>
                        <input type="email" name="" id="password" placeholder="Enter your email..."
                        onChange={function(e) {setEmailInput(e.target.value)}}/>

                        <label htmlFor="login-password" className="">Password</label>
                        <input type="password" name="" id="password" placeholder="Enter your password..."
                        onChange={function(e) {setPasswordInput(e.target.value)}}/>

                        <button type="submit" className="btn">Login</button>
                    </form>

                    <NavLink to="/Register" end>
                        <p className="cursor-pointer">Have not registered?</p>
                    </NavLink>
                        
                    <NavLink to="/Forgot_Password" end>
                        <p>Forgot password?</p>
                    </NavLink>
                </div>
            </section>
        </>
    )
}