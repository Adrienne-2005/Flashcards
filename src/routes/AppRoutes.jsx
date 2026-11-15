import { Routes, Route  } from "react-router";
import App from './App.jsx'
import CreateDeck from './CreateDeck.jsx';

function AppRoutes() {
    return (
        <Routes>
            <Route index element={<App />} />
            <Route path="CreateDeck" element={<CreateDeck />} />
        </Routes>
    )
}

export default AppRoutes;