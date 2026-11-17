function DeckTemplate() {
    const Title = "DCIT 26"
    const Desc = "application and developmentT"

    const deckTitle = Title.toUpperCase();
    const deckDesc = Desc.toUpperCase();
    const itemCards = 15;

    return (
        <>
            <section className="card bg-[#EEEEEE] w-full cursor-pointer relative -z-20">
                <figure className="shrink-0">
                    <div className="bg-[#F76060] w-full h-2.5"></div>
                </figure>

                <div className="card-body flex flex-col justify-between overflow-hidden relative">
                    <div className="overflow-clip">
                        <div className="grid grid-cols-2">
                            <p className="text-2xl font-bold line-clamp-1">{deckTitle}</p>
                            <svg aria-label="More" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current text-end justify-end">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/>
                            </svg>
                        </div>

                        <div className="px-1 mt-1">
                            <p className="text-base font-bold text-[#838383] line-clamp-2">{deckDesc}</p>
                        </div>
                    </div>

                    <p className="text-md text-[#a3a3a3] font-bold text-end shrink-0">{itemCards} CARDS</p>
                </div>
            </section>
        </>
    )
}

export default DeckTemplate