// ! FOR TEMPLATE PURPOSE ONLY

import { NavLink } from "react-router-dom";
import { SampleVariable } from "./DeckTemplate"
import DeckMenu from "../components/DeckMenu";
import CreateAndStart from "../components/CreateAndStart";
import CollapseCard from "../components/CollapseCard";

export default function DeckInfoTemplate() {
    const {AssignedColor, DeckCourseCode, Subject, ItemCards} = SampleVariable();

    return (
        <>
            <nav className="navbar grid grid-cols-2 bg-base-100 items-center justify-end">
                <div className="mr-auto">
                    <button className="btn btn-square btn-ghost">
                        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>

                <NavLink to="/">
                    <svg className="mr-4 ml-auto" xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#3E3E3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M10 3H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h4M16 17l5-5-5-5M19.8 12H9"/>
                    </svg>
                </NavLink>
            </nav>

            <main className="container mx-auto px-[7%] relative">
                <section className="card my-4 rounded-md bg-base shadow-sm w-full h-35 relative">
                    <figure className="shrink-0">
                        <div className="w-full h-2.5" style={{backgroundColor: AssignedColor}}></div>
                    </figure>

                    <div className="card-body flex flex-col justify-between min-h-0 px-6 relative">
                        <DeckMenu />

                        <div className="min-h-0">
                            <p className="leading-tight text-2xl font-bold line-clamp-1 pr-10">{DeckCourseCode}</p>
                            <div className="px-2 mt-0.5">
                                <p className="leading-relaxed text-base font-normal text-[#595959] line-clamp-2">{Subject}</p>
                            </div>
                        </div>
                    
                        {/* <div className="shrink-0">
                            <div className="grid">
                                <p className="text-right text-sm font-medium text-[#545454]">
                                    <i className="fa-regular fa-note-sticky" /> {ItemCards} cards
                                </p>
                            </div>
                        </div> */}
                    </div>
                </section>

                <CreateAndStart />

                <h3 className=" my-4 text-xl font-semibold">{ItemCards} Cards</h3>

                <CollapseCard />
            </main>
        </>
    )
}