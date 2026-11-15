import { NavLink } from "react-router-dom";
import { useRef, useState, useEffect } from 'react';

function CreateDeck() {
    const titleInput = useRef("");
    const descriptionInput = useRef("");

    const [titleCount, setTitleCount] = useState(0);
    const [descriptionCount, setDescriptionCount] = useState(0);
    const [error, setError] = useState("");

    const titleMax = 10;
    const descMax = 30;

    useEffect(function() {
        setTitleCount(titleInput.current.value.length);
        setDescriptionCount(descriptionInput.current.value.length);
    }, []);

    function Validation(event) {
        event.preventDefault();
        const title = titleInput.current.value.trim();
        const description = descriptionInput.current.value.trim();

        if (title === "" || description === "") {
            console.log("EMPTY STRING :: Empty title or description");
            setError("Title and description are required");
            return;
        };

        setError("");
        console.log("TITLE :: ", title);
        console.log("DESCRIPTION :: ", description);

        titleInput.current.value = "";
        descriptionInput.current.value = "";
        setTitleCount(0);
        setDescriptionCount(0);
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
                        <p className="text-md font-bold">TITLE</p>
                        <input 
                            className="text-sm"
                            type="text" 
                            placeholder="Enter title name..." 
                            id="title" 
                            ref={titleInput}
                            maxLength={titleMax}
                            onChange={function() {
                                return setTitleCount(titleInput.current.value.length);
                            }}
                        />
                        <p>{titleCount} / {titleMax}</p>

                        <p className="text-md font-bold">DESCRIPTION</p>
                        <input
                            className="text-sm"
                            type="text" 
                            placeholder="Enter description..." 
                            id="desc" 
                            ref={descriptionInput}
                            maxLength={descMax}
                            onChange={function() {
                                return setDescriptionCount(descriptionInput.current.value.length);
                            }}
                        />
                        <p>{descriptionCount} / {descMax}</p>
                    </div>

                    <div>
                        <button className="btn" id="create" type="submit">
                            <p>Create</p>
                        </button>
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