function DeckTemplate() {
    const deckTitle = "DCIT 26"
    const deckDesc = "APPLICATION AND DEVELOPMENT"
    const itemCards = 15;

    return (
        <>
            <div className="card bg-[#EEEEEE] w-full h-full cursor-pointer m-[1.5rem_0] relative -z-20">
                <figure>
                    <div className="bg-[#F76060] w-full h-3"></div>
                </figure>

                <div className="card-body">
                    <p className="text-2xl font-bold">{deckTitle}</p>
                    <p className="text-md font-bold text-[#575757]">{deckDesc}</p>
                    <p className="text-md text-[#717070] font-bold text-end justify-end">{itemCards} CARDS</p>
                </div>
            </div>
        </>
    )
}

export default DeckTemplate