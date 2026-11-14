import { useEffect } from 'react';
import HamburgerIcon from './components/ham-icon';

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

      <main className="m-[10vh_7%_0]">
        <section className="">
          <div className="create w-full h-auto bg-[#D9D9D9] p-[3rem_0] m-[1.5rem_0]">
            <div className="font-black text-center justify-center">
              <p className="text-4xl">+</p>
              <p className="">CREATE NEW</p>
            </div>
          </div>

          {/* 
            BOILER PLATE WHEN CREATING A NEW CARD
            Press cmd + / to instant remove or add the comment
          */}
          
          {/* <div className="w-100% h-auto bg-[#D9D9D9] p-[3rem_0] m-[1.5rem_0]">
            <div className="font-black text-center justify-center-safe">
              <p className="text-4xl">+</p>
              <p className="">CREATE NEW</p>
            </div>
          </div> */}
        </section>
      </main>
    </>
  )
}

export default App