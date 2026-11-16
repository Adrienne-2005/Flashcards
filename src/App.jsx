import HamburgerIcon from "./components/Drawer";
import DeckTemplate from "./template/DeckTemplate";

import { NavLink } from "react-router-dom";
import { useEffect } from 'react';

function App() {
  useEffect( function() {
    var createNew = document.getElementsByClassName("create")[0];

    function clickCreate() {
      console.log("switch successful");
    }
    if (createNew) {
      createNew.addEventListener("click", clickCreate);
    }
  }, []);

  return (
    <>
      <nav className="bg-white top-0 left-0 fixed w-full">
        <div className="grid grid-cols-2 items-center p-[5%] font-black text-xl">
          <p>FLASHCARD.UI</p>
          <HamburgerIcon />
        </div>
      </nav>
      
      <main className="m-[5rem_7%_0]">
        {/* <section className="card">
          <NavLink to="/CreateDeck" end>
            <div className="create w-full h-auto bg-[#D9D9D9] p-[3rem_0] m-[1.5rem_0]">
              <div className="font-black text-center justify-center">
                <p className="text-4xl">+</p>
                <p className="">CREATE NEW</p>
              </div>
            </div>
          </NavLink>
        </section> */}

        <section className="create card bg-[#D9D9D9] cursor-pointer p-[1rem_0] m-[1.5rem_0] relative -z-20">
          <NavLink to="/CreateDeck" end>
            <div className="card-body font-black text-center justify-center">
              <p className="text-4xl">+</p>
              <p className="">CREATE NEW</p>
            </div>  
          </NavLink>
        </section>



        <DeckTemplate />
      </main>
    </>
  );
}

export default App;
