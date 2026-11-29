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
      <nav className="navbar bg-white shadow-sm top-0 left-0 fixed z-10">
        <div className="flex-none">
          <button className="btn btn-square btn-ghost">
            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        <div className="flex-1">
          <a className="btn btn-ghost text-xl font-bold text-[#414141]">FLASHCARD.UI</a>
        </div>
        <div className="flex-none">
          <HamburgerIcon />
        </div>
      </nav>
      
      <main className="container m-[5rem_auto] px-[7%] relative">
        <section id="CreateNewDeck" className="create card bg-base shadow-sm cursor-pointer m-[1.5rem_0] relative w-full h-30 rounded-none">
          <NavLink to="/CreateDeck" end>
            <div className="card-body text-center py-6 font-bold self-center min-h-0">
              <p className="text-4xl"><i className="fa-regular fa-square-plus" /></p>
              <p className="text-base">CREATE NEW DECKS</p>
            </div>  
          </NavLink>
        </section>

        <DeckTemplate />
      </main>
    </>
  );
}

export default App;
