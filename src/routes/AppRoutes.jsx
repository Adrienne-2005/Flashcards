import { Routes, Route } from "react-router-dom";
import App from "../App.jsx";
import CreateDeck from "./CreateDeck.jsx";
import DeckInfoTemplate from "../template/DeckInfoTemplate.jsx";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/CreateDeck" element={<CreateDeck />} />
            <Route path="/DeckInfoTemplate" element={<DeckInfoTemplate />} />
        </Routes>
    );
}

export default AppRoutes;