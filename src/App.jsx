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
      {/* <nav className="bg-white top-0 left-0 fixed w-full">
        <div className="grid grid-cols-2 items-center p-[5%] font-black text-xl">
          <p>FLASHCARD.UI</p>
          <HamburgerIcon />
        </div>
      </nav> */}

      <nav className="navbar bg-white shadow-sm top-0 left-0 fixed z-10">
        <div className="flex-none">
          <button className="btn btn-square btn-ghost">
            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">FLASHCARD.UI</a>
        </div>
        <div className="flex-none">
          <HamburgerIcon />
        </div>
      </nav>
      
      <main className="m-[5rem_7%_0]">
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
