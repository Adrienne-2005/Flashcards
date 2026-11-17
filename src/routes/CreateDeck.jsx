import { NavLink } from "react-router-dom";
import { useState } from 'react';
import { storeToDeckStorage } from "../utils/deckStorage";

// import CreateBtn from '../components/CreateBtn'

function CreateDeck() {
    const [titleInput, setTitleInput] = useState("");
    const [descriptionInput, setDescriptionInput] = useState("");

    const [error, setError] = useState("");

    const titleMax = 10;
    const descMax = 30;

    function Validation(event) {
        event.preventDefault();

        if (titleInput === "" || descriptionInput === "") {
            console.log("EMPTY STRING :: Empty title or description");
            setError("Title and description are required");
            return;
        };

        setError("");
        console.log("TITLE :: ", titleInput);
        console.log("DESCRIPTION :: ", descriptionInput);
    };

    return (
        <>  
            <NavLink to="/">
                <p className="text-4xl p-[5%]">↩</p>
            </NavLink>

            <section className='p-[1rem_8%]'>
                <div className="p-[0_0_1rem]">
                    <p className="text-xl font-bold">CREATING NEW DECS</p>
                </div>

                <form action="" onSubmit={Validation}>
                    <div className="">
                        <p className="text-md font-bold">COURSE CODE</p>
                        <input 
                            className="text-sm"type="text" placeholder="Enter title name..." id="title" maxLength={titleMax}
                            onChange={(e) => {setTitleInput(e.target.value)}}
                        />
                        <p>{titleInput.length} / {titleMax}</p>

                        <p className="text-md font-bold">COURSE SUBJECT</p>
                        <textarea
                            className="text-sm resize-none h-32 overflow-hidden" type="text" placeholder="Enter description..." id="desc" maxLength={descMax}
                            onChange={(e) => {setDescriptionInput(e.target.value)}}
                        />
                        <p>{descriptionInput.length} / {descMax}</p>
                    </div>

                    <div>
                        <button className="btn" id="create" type="submit" onClick={() => storeToDeckStorage(titleInput, descriptionInput)}>Create</button>
                        {error && <p className="text-red-400">{error}</p>}
                    </div>
                </form>
            </section>

            <section className="">
                
            </section>
        </>
    );
}

export default CreateDeck;