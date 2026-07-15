import LoginPage from '../views/loginPage';
import RegistarPage from "../views/registarPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
 export default function AppRouter () {
    return(
        <BrowserRouter>
    <Routes>
    <Route path="/" element={<RegistarPage />} />
    <Route path="/login" element={<LoginPage />} />

    </Routes>
    </BrowserRouter>
    );
 }