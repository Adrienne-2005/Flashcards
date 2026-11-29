export default function HamburgerIcon() {
  // BOILERPLATE FOR LOCAL STORAGE VALIDATION
    const Cards = 0;

    return (
        <div className="drawer drawer-end">
            <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
        
            <div className="drawer-content">
                <label htmlFor="my-drawer-5" className="drawer-button btn btn-square btn-ghost">
                    <svg aria-label="More" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/>
                    </svg>
                </label>
            </div>
        

            <div className="drawer-side z-50">
                <label htmlFor="my-drawer-5" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="bg-white text-base-content min-h-full w-64 sm:w-80 p-6 font-normal">
                    {Cards > 0 ? (<p className="font-bold">CARDS</p>) : (<p className="text-[#acabab] font-thin text-lg">No cards has been created</p>)}
                </div>
            </div>
        </div>
    );
}