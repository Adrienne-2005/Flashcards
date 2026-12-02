import { NavLink } from "react-router-dom";

const options = [
    {id: 'create',  text: 'CREATE', icon: 'fa-regular fa-square-plus'},
    {id: 'start', text: 'START', icon: 'fa-regular fa-circle-play'}
];

export default function CreateAndStart() {
    return (
        <section className="grid grid-cols-2 my-4 gap-5">
            {options.map(function(options) {
                return (
                    <div key={options.id} className="card bg-base shadow-sm cursor-pointer relative w-full rounded-none">
                        <div className="card-body text-center py-5 self-center min-h-0">
                            <NavLink>
                                <p className="text-3xl"><i className={options.icon} /></p>
                            </NavLink>

                            <NavLink>
                                <p className="text-sm font-semibold">{options.text}</p>
                            </NavLink>
                        </div>
                    </div>
                )
            })}
        </section>
    )
}