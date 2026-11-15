import { Routes, Route } from "react-router-dom";
import App from "../App.jsx";
import CreateDeck from "./CreateDeck.jsx";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/CreateDeck" element={<CreateDeck />} />
        </Routes>
    );
}

export default AppRoutes;