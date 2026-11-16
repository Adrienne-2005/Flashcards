function DeckTemplate() {
    const deckTitle = "DCIT 26"
    const deckDesc = "APPLICATION AND DEVELOPMENT"
    const itemCards = 15;

    return (
        <>
            <section className="card bg-[#EEEEEE] w-full h-full cursor-pointer m-[1.5rem_0] relative -z-20">
                <figure>
                    <div className="bg-[#F76060] w-full h-2.5"></div>
                </figure>

                <div className="card-body">
                    <p className="text-2xl font-bold">{deckTitle}</p>
                    <div className="p-[0_0.5rem]">
                        <p className="text-md font-bold text-[#5d5d5d]">{deckDesc}</p>
                    </div>
                    <p className="text-md text-[#7e7e7e] font-bold text-end justify-end">{itemCards} CARDS</p>
                </div>
            </section>
        </>
    )
}

export default DeckTemplate