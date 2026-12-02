const colorPicker = [
    {
        red:  '#f87979',
        green:  '#73e885',
        purple: '#7f79f8',
        pink:   '#f279f8',
        yellow: '#f8ce79',
        cyan:   '#79ccf8]',
        lime:   '#c7ee74',
    },
]

function assignedColor() {
    
}

export function DeckChoosingColor() {
    return (
        <div className="my-5 card shadow-sm rounded-md">
            <figure className="shrink-0">
                <div className="w-full h-2.5 bg-[#f87979]"></div>
            </figure>
            <div className="p-5">
                <p className="py-1 text-xl font-bold">DECK CARDS</p>
                <p className="py-1 text-sm text-zinc-400 font-light">Choose your deck cards</p>
                
                <div className="py-1 grid grid-cols-7 place-items-center pt-3 text-xl">
                    <div className="tooltip" data-tip="red">
                        <i className="fa-solid fa-circle text-[#f87979]" />
                    </div>
                    
                    <div className="tooltip" data-tip="green">
                        <i className="fa-solid fa-circle text-[#73e885]" />
                    </div>

                    <div className="tooltip" data-tip="purple">
                        <i className="fa-solid fa-circle text-[#7f79f8]" />
                    </div>

                    <div className="tooltip" data-tip="pink">
                        <i className="fa-solid fa-circle text-[#f279f8]" />
                    </div>

                    <div className="tooltip" data-tip="yellow">
                        <i className="fa-solid fa-circle text-[#f8ce79]" />
                    </div>

                    <div className="tooltip" data-tip="cyan">
                        <i className="fa-solid fa-circle text-[#79ccf8]" />
                    </div>
                    
                    <div className="tooltip" data-tip="lime">
                        <i className="fa-solid fa-circle text-[#c7ee74]" />
                    </div>
                </div>
            </div>
        </div>
    );
}