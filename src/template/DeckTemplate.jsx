// ! FOR TEMPLATE PURPOSE ONLY

function DeckMenu() {
    return (
        <>
            <button type="button" aria-label="More" className="btn btn-square btn-ghost btn-sm absolute top-3 right-3" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" }}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-5 w-5 stroke-current">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
            </button>

            <ul className="dropdown dropdown-end menu w-44 rounded-box bg-base-100 shadow-sm" popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" }}>
                <li>
                    <button type="button" className="my-1">
                        <i className="fa-regular fa-pen-to-square" /> Edit
                    </button>
                </li>
                <li>
                    <button type="button" className="my-1">
                        <i className="fa-regular fa-copy" /> Copy
                    </button>
                </li>
                <li>
                    <button type="button" className="my-1">
                        <i class="fa-regular fa-share-from-square" /> Share
                    </button>
                </li>
                <li>
                    <button type="button" className="my-1">
                        <i className="fa-regular fa-trash-can" /> Delete
                    </button>
                </li>
            </ul>
        </>
    )
}

function DeckTemplate() {
    const CourseCode = "DCIT 26";
    const Subject = "Application and Development";
    const AssignedColor = '#f87979';

    const deckCourseCode = CourseCode.toUpperCase();
    const deckSubject = Subject;
    const itemCards = 15;

    return (
        <>
            <section className="card rounded-md bg-base shadow-sm w-full h-46.5 relative m-[1.5rem_0]">
                <figure className="shrink-0">
                    <div className="w-full h-2.5" style={{backgroundColor: AssignedColor}}></div>
                </figure>

                <div className="card-body flex flex-col justify-between min-h-0 px-6 relative">
                    <DeckMenu />

                    <div className="min-h-0">
                        <p className="leading-tight text-2xl font-bold line-clamp-1 pr-10">{deckCourseCode}</p>
                        <div className="px-2 mt-0.5">
                            <p className="leading-relaxed text-base font-normal text-[#595959] line-clamp-2">{deckSubject}</p>
                        </div>
                    </div>

                    <div className="shrink-0">
                        <hr className="my-3 text-stone-200" />

                        <div className="grid grid-cols-2">
                            <p className="text-left text-sm font-medium text-[#545454]">
                                <i className="fa-regular fa-note-sticky" /> {itemCards} cards
                            </p>

                            <p className="text-right font-medium cursor-pointer" style={{color: AssignedColor}}>View Cards <i class="fa-solid fa-chevron-right" /></p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default DeckTemplate