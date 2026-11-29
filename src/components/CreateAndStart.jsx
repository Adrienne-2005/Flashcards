const options = [
    {text: 'CREATE', icon: 'fa-regular fa-square-plus'},
    {text: 'START', icon: 'fa-regular fa-circle-play'}
];

export default function CreateAndStart() {
    return (
        <section className="grid grid-cols-2 my-1 gap-5">
            {options.map(function(option) {
                return(
                    <div className="create card bg-base shadow-sm cursor-pointer m-[1.5rem_0] relative w-full h-30 rounded-none">
                        <div className="card-body text-center py-6 font-bold self-center min-h-0">
                            <p className="text-4xl"><i class={option.icon} /></p>
                            <p className="text-base">{option.text}</p>
                        </div>  
                    </div>
                )
            })}
        </section>

    )
}