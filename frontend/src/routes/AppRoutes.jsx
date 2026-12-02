import { Routes, Route } from "react-router-dom";
import App from "../App.jsx";
import CreateDeck from "../pages/CreateDeck.jsx";
import DeckInfoTemplate from "../template/DeckInfoTemplate.jsx";

import Register from "../pages/Register.jsx";
import Login from "../pages/login.jsx";
import ForgotPassword from "../pages/ForgotPassword.jsx";
import ResetPassword from "../pages/ResetPassword.jsx";
import Otp from "../pages/Otp.jsx";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/CreateDeck" element={<CreateDeck />} />
            <Route path="/Deck_Info_Template" element={<DeckInfoTemplate />} />

            <Route path="/Register" element={<Register />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/Forgot_Password" element={<ForgotPassword />} />
            <Route path="/Reset_Password" element={<ResetPassword />} />
            <Route path="/Otp" element={<Otp />} />
        </Routes>
    );
}

export default AppRoutes;