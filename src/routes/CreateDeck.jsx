import { NavLink } from "react-router-dom";
import { useRef, useState } from 'react';

function CreateDeck() {
    const titleInput = useRef("");
    const descriptionInput = useRef("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        const title = titleInput.current.value.trim();
        const description = descriptionInput.current.value.trim();

        if (title === "" || description === "") {
            setError("Empty title and description string");
            return;
        };

        setError("");
        console.log("TITLE AND DESCRIPTION :: ", title.trim(), description.trim());

        titleInput.current.value = "";
        descriptionInput.current.value = "";
    };

    return (
        <>  
            <NavLink to="/">
                <p className="text-4xl p-[5%]">↩</p>
            </NavLink>

            <section className='p-[1rem_8%]'>
                <div className="">
                    <p className="text-xl font-bold">CREATING NEW DECS</p>
                </div>

                <form action="" onSubmit={handleSubmit}>
                    <div className="">
                        <p className="text-md font-bold">TITLE</p>
                        <input type="text" placeholder="Enter title name..." id="title" ref={titleInput}></input>

                        <p className="text-md font-bold">DESCRIPTION</p>
                        <input type="text" placeholder="Enter description..." id="desc" ref={descriptionInput}></input>
                    </div>

                    <div>
                        <button className="btn" id="create" type="submit">Create</button>
                        {error && <p>{error}</p>}
                    </div>
                </form>
            </section>

            <section className="">
                
            </section>
        </>
    );
}

export default CreateDeck;