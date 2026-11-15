export default function HamburgerIcon() {
    //BOILERPLATE FOR LOCAL STORAGE VALIDATION
    var Cards = 0; 

    return (
        <div className="drawer drawer-end">
            <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content justify-self-end">
                <label htmlFor="my-drawer-5" className="drawer-button">
                    <i className="fa-solid fa-bars"></i>
                </label>
            </div>

            <div className="drawer-side">
                <label htmlFor="my-drawer-5" aria-label="close sidebar" className="drawer-overlay"></label>
                <div className="bg-white min-h-full w-[65%] p-[10%] font-regular">
                    {Cards > 0 && <p className="">CARDS</p>}
                    {!Cards && <p className="text-[#acabab] font-thin text-lg">No cards has been created</p>}
                </div>
            </div>
        </div>
    );
}