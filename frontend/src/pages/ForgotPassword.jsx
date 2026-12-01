import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
    const [EmailInput, setEmailInput] = useState("");
    const changePassword = useNavigate();

    function EmailChceker(event) {
        event.preventDefault();

        if (EmailInput === "") {
            console.log("INVALID DATA :: Email doesn't matched, try again!")
            return
        }

        console.log("SYSTEM :: Email verified!");
        changePassword("/Reset_Password");
    }

    return (
        <section className="container mx-auto justify-center">
            <div className=" m-10">
                <h1 className="font-bold text-2xl py-5">Password reset</h1>

                <form action="" noValidate className="grid grid-cols-1 mx-5 gap-2" onSubmit={EmailChceker}>
                    <label htmlFor="">Email</label>
                    <input type="email" name="" id="" placeholder="Enter your email here..."
                    onChange={function(e) {setEmailInput(e.target.value)}}/>

                    <button type="submit" className="btn">Enter</button>
                </form>

                <p><span className="font-bold">TAKE NOTE: </span>Once you've entered the email, there will be a 6 digit authentication code to prove that account is yours</p>
            </div>
        </section>
    )
}