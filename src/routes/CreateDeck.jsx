import { NavLink } from "react-router-dom";
import { useState } from 'react';
import { storeToDeckStorage } from "../utils/deckStorage";

function CreateDeck() {
    const [courseCodeInput, setCourseCodeInput] = useState("");
    const [courseSubInput, setCourseSubInput] = useState("");

    const [error, setError] = useState("");

    const courseCodeMax = 10;
    const courseSubMax = 30;

    function Validation(event) {
        event.preventDefault();

        if (courseCodeInput === "" || courseSubInput === "") {
            console.log("INPUT INVALID :: Empty string");
            setError("Course code and subject are required");
            return;
        };

        setError("");
        console.log("courseCode :: ", courseCodeInput);
        console.log("courseSubRIPTION :: ", courseSubInput);
    };

    return (
        <>  
            <nav className="navbar bg-base-100 flex items-center justify-end">
                <NavLink to="/">
                    <svg className="mr-4" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#3E3E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 3H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h4M16 17l5-5-5-5M19.8 12H9"/>
                    </svg>
                </NavLink>
            </nav>

            <section className='p-[0_8%]'>
                <div className="">
                    <p className="text-2xl font-bold">CREATING NEW DECS</p>
                </div>

                <form action="" onSubmit={Validation} className="">
                    <div className="card shadow-sm p-5 my-4">
                        <p className="text-lg font-bold">COURSE CODE <span className="font-normal text-xs ml-3 text-zinc-400">(required)</span></p>
                        <input 
                            className="text-sm text-zinc-600 font-light focus:outline-none" type="text" placeholder="Enter your course code..." id="courseCode" maxLength={courseCodeMax}
                            onChange={(e) => {setCourseCodeInput(e.target.value)}} autoComplete="off"
                        />
                        <p className="text-right text-xs text-zinc-400">{courseCodeInput.length} / {courseCodeMax}</p>
                    </div>

                    <div className="card shadow-sm p-5 my-4">
                        <p className="text-lg font-bold">COURSE SUBJECT <span className="font-normal text-xs ml-3 text-zinc-400">(required)</span></p>
                        <input
                            className="text-sm resize-none overflow-hidden text-zinc-600 font-light focus:outline-none" type="text" placeholder="Enter your course subject..." id="courseSub" maxLength={courseSubMax}
                            onChange={(e) => {setCourseSubInput(e.target.value)}} autoComplete="off"
                        />
                        <p className="text-right text-xs text-zinc-400">{courseSubInput.length} / {courseSubMax}</p>
                    </div>

                    <div className="card shadow-sm p-5 my-4">
                        <p className="text-lg font-bold">DECK CARDS</p>
                        <p className="text-sm text-zinc-400 font-light">Choose your deck cards</p>
                        <div className="grid grid-cols-7 place-items-center pt-3 text-xl">
                            <div className="tooltip" data-tip="red">
                                <i className="fa-solid fa-circle text-[#f87979]" />
                            </div>
                            
                            <div className="tooltip" data-tip="green">
                                <i className="fa-solid fa-circle text-[#73e885]" />
                            </div>

                            <div className="tooltip" data-tip="purple">
                                <i className="fa-solid fa-circle text-[#7f79f8]" />
                            </div>

                            <div className="tooltip" data-tip="pink">
                                <i className="fa-solid fa-circle text-[#f279f8]" />
                            </div>

                            <div className="tooltip" data-tip="yellow">
                                <i className="fa-solid fa-circle text-[#f8ce79]" />
                            </div>

                            <div className="tooltip" data-tip="cyan">
                                <i className="fa-solid fa-circle text-[#79ccf8]" />
                            </div>
                            
                            <div className="tooltip" data-tip="lime">
                                <i className="fa-solid fa-circle text-[#c7ee74]" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <button className="btn btn-ghost shadow-sm border-none my-3 ml-5 text-lg text-zinc-600" id="create" type="submit" onClick={() => storeToDeckStorage(courseCodeInput, courseSubInput)}>Create</button>
                        {error && <p className="text-red-400">{error}</p>}
                    </div>
                </form>
            </section>
        </>
    );
}

export default CreateDeck;