import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { storeToDeckStorage } from "../utils/deckStorage";

export default function Register() {
    const [UsernameInput, setUsernameInput] = useState("");
    const [EmailInput, setEmailInput] = useState("");
    const [Course, setCourse] = useState("");
    const [PasswordInput, setPasswordInput] = useState("");
    const [ConfirmPassword, setConfirmPassword] = useState("");
    const home = useNavigate();

    function RegisterInput(event) {
        event.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (UsernameInput === "" || EmailInput === "" || Course === "" || PasswordInput === "" || ConfirmPassword === "") {
            console.log("INVALID DATA :: Fill up all of requirements needed!")
            return
        }

        if (PasswordInput !== ConfirmPassword) {
            console.log("INVALID DATA :: Password must be same as previous entered!")
            return
        }

        if (!emailRegex.test(EmailInput.trim())) {
            console.log("INVALID DATA :: This is not a standard email format!")
            return
        }

        console.log("SYSTEM :: New account created!");
        home("/");
    }

    return (
        <>
            <section className="container mx-auto justify-center">
                <div className="m-10">
                    <h1 className="font-bold text-2xl py-5">Register</h1>

                    <form action="" noValidate className="grid grid-cols-1 mx-5 gap-2" onSubmit={RegisterInput}>
                        <label htmlFor="">Email</label>
                        <input type="email" name="" id="username" placeholder="Enter your email"
                        onChange={function(e) {setEmailInput(e.target.value)}}/>

                        <label htmlFor="">Username</label>
                        <input type="text" name="" id="username" placeholder="Enter your username"
                        onChange={function(e) {setUsernameInput(e.target.value)}}/>

                        <label htmlFor="">Course</label>
                        <select defaultValue="" id="course"
                        onChange={function(e) {setCourse(e.target.value)}}>
                            <option value="" disabled>Select an option</option>
                            <option value="CS">Computer Science</option>
                            <option value="IT">Information and Technology</option>
                            <option value="ComEng">Computer Engineer</option>
                        </select>

                        <label htmlFor="">Password</label>
                        <input type="password" name="" id="username" placeholder="Enter your username"
                        onChange={function(e) {setPasswordInput(e.target.value)}}/>

                        <label htmlFor="">Confirm password</label>
                        <input type="password" name="" id="username" placeholder="Confirm your username"
                        onChange={function(e) {setConfirmPassword(e.target.value)}}/>

                        <button type="submit" className="btn" onSubmit={function() {
                        return storeToDeckStorage(UsernameInput, EmailInput, Course, Course, PasswordInput, ConfirmPassword)}}>
                            Register
                        </button>
                    </form>
                </div>
            </section>
        </>
    )
}