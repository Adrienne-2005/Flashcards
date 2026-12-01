import { NavLink } from "react-router-dom";
import { useState } from 'react';
import { storeToDeckStorage } from "../utils/deckStorage";
import { DeckChoosingColor } from "../components/DeckChoosingColor";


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
        console.log("courseSubject :: ", courseSubInput);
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
                    <div className="my-5 card shadow-sm rounded-md">
                        <figure className="shrink-0">
                            <div className="w-full h-2.5 bg-[#f87979]"></div>
                        </figure>

                        <div className="p-5">
                            
                            <p className="text-xl font-bold py-1">COURSE CODE</p>
                            <input 
                                className="w-full py-1 text-sm text-zinc-800 font-light focus:outline-none" type="text" placeholder="Enter your course code..." id="courseCode" maxLength={courseCodeMax}
                                onChange={function(e) {setCourseCodeInput(e.target.value)}} autoComplete="off"
                            />
                            <p className="text-right text-xs text-zinc-400">{courseCodeInput.length} / {courseCodeMax}</p>
                        </div>
                    </div>

                    <div className="my-5 card shadow-sm rounded-md">
                        <figure className="shrink-0">
                            <div className="w-full h-2.5 bg-[#f87979]"></div>
                        </figure>

                        <div className="p-5">
                            <p className="py-1 text-xl font-bold">COURSE SUBJECT</p>
                            <input
                                className="w-full py-1 text-sm text-zinc-800 font-light focus:outline-none" type="text" placeholder="Enter your course subject..." id="courseSub" maxLength={courseSubMax}
                                onChange={function(e) {setCourseSubInput(e.target.value)}} autoComplete="off"
                            />
                            <p className="py-1 text-right text-xs text-zinc-400">{courseSubInput.length} / {courseSubMax}</p>
                        </div>
                    </div>

                    <DeckChoosingColor />

                    <div>
                        <button className="btn btn-ghost shadow-sm border-none my-3 ml-5 text-lg text-[#3E3E3E]" id="create" type="submit" onClick={() => storeToDeckStorage(courseCodeInput, courseSubInput)}>Create</button>
                        {error && <p className="text-red-400">{error}</p>}
                    </div>
                </form>
            </section>
        </>
    );
}

export default CreateDeck;