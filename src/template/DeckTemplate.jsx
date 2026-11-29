// ! FOR TEMPLATE PURPOSE ONLY
import { NavLink } from "react-router-dom";
import DeckMenu from "../components/DeckMenu";

export function SampleVariable() {
    const CourseCode = "DCIT 26";
    const Subject = "Application and Development";
    const AssignedColor = '#f87979';
    const DeckCourseCode = CourseCode.toUpperCase();
    const ItemCards = 15;

    return {AssignedColor, DeckCourseCode, Subject, ItemCards}
}

function DeckTemplate() {
    const {AssignedColor, DeckCourseCode, Subject, ItemCards} = SampleVariable();

    return (
        <>
            <section className="card rounded-md bg-base shadow-sm w-full h-46.5 relative m-[1.5rem_0]">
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

                    <div className="shrink-0">
                        <hr className="my-3 text-stone-200" />

                        <div className="grid grid-cols-2">
                            <p className="text-left text-sm font-medium text-[#545454]">
                                <i className="fa-regular fa-note-sticky" /> {ItemCards} cards
                            </p>

                            <NavLink to="./DeckInfoTemplate" end>
                                <p className="text-right font-medium cursor-pointer" style={{color: AssignedColor}}>View Cards <i class="fa-solid fa-chevron-right" /></p>
                            </NavLink>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default DeckTemplate