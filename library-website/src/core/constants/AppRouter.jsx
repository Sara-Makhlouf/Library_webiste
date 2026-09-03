import DashboardPage from '../../feature/auth/views/dashboard';
import LoginPage from '../../feature/auth/views/loginPage';
import VerifyOtpPage from '../../feature/auth/views/otpPage';
import RegistarPage from "../../feature/auth/views/registarPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SettingsPage from '../../feature/setting/view/settingPage';
import ProfilePage from '../../feature/profile/view/profilePage';
import FavPage from '../../feature/fav/view/favPage';
import BooksPage from '../../feature/books/view/booksPage';
import BookDetailsPage from '../../feature/books/view/detailsPage';
 export default function AppRouter () {
    return(
        <BrowserRouter>
    <Routes>
    <Route path="/" element={<RegistarPage />} />
    <Route path="/login" element={<LoginPage />} />
<Route path='/verify' element={<VerifyOtpPage/>}></Route>
<Route path='/dashboard' element={<DashboardPage/>}></Route>
<Route path='/settings' element={<SettingsPage/>}></Route>
<Route path='/profile' element={<ProfilePage/>}></Route>
<Route path='/favourites' element={<FavPage/>}></Route>
<Route path="/books" element={<BooksPage />} />
<Route path="/books/:id" element={<BookDetailsPage />} />
    </Routes>
    </BrowserRouter>
    );
 }