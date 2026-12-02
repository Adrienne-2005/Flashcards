import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { storeToDeckStorage } from "../utils/deckStorage";

export default function ResetPassword() {
    const [PasswordInput, setPasswordInput] = useState("");
    const [ConfirmPassword, setConfirmPassword] = useState("");
    const login = useNavigate();

    function ChangePassword(event) {
        event.preventDefault();

        if (PasswordInput === "" || ConfirmPassword === "") {
            console.log("INVALID DATA :: Fill up all of requirements needed!")
            return
        }

        if (PasswordInput !== ConfirmPassword) {
            console.log("INVALID DATA :: Password must be same as previous entered!")
            return
        }

        console.log("SYSTEM :: New password created!");
        login("/Login");
    }

    return (
        <section>
            <section className="container mx-auto justify-center">
                <div className=" m-10">
                    <form action="" noValidate className="grid grid-cols-1 mx-5 gap-2" onSubmit={ChangePassword}>
                        <label htmlFor="">New password</label>
                            <input type="password" name="" id="username" placeholder="Enter your username"
                            onChange={function(e) {setPasswordInput(e.target.value)}}/>
                        
                            <label htmlFor="">Confirm password</label>
                            <input type="password" name="" id="username" placeholder="Confirm your username"
                            onChange={function(e) {setConfirmPassword(e.target.value)}}/>
                        
                            <button type="submit" className="btn" onSubmit={function() {
                            return storeToDeckStorage(PasswordInput, ConfirmPassword)}}>
                                Register
                            </button>
                    </form>
                </div>
            </section>
        </section>
    )
}