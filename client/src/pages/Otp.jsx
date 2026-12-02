import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Otp() {
    const [codes, setCodes] = useState("");
    const changePassword = useNavigate("");

    function InputCodes(event) {
        event.preventDefault();
        const trimOTP = codes.trim();

        if (!trimOTP) {
            console.log("INVALID DATA :: One time password (OTP) is required before you change the password!")
            return
        }

        if (!/^\d{6}$/.test(trimOTP)) {
            console.log("INVALID DATA :: One time password (OTP) should not contain strings and symbols")
            return;
        }

        console.log("SYSTEM :: OTP verified!");
        changePassword("/Reset_Password");
    }

    return (
        <section className="container mx-auto justify-center">
            <div className=" m-10">
                <h1 className="font-bold text-2xl py-5">6-Digit codes</h1>
                
                <form action="" noValidate className="grid grid-cols-1 mx-5 gap-2" onSubmit={InputCodes}>
                    <label className="otp">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>

                        <input type="text" autoComplete="one-time-code" inputMode="numeric" maxLength={6} pattern="[0-9]{6}" required 
                        onChange={function(e) {setCodes(e.target.value)}}/>
                    </label>

                    <button type="submit" className="btn">Enter</button>
                </form>
            </div>
        </section>
    )
}