export default function DeckMenu() {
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
                        <i className="fa-regular fa-share-from-square" /> Share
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