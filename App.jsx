import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Home from "./pages/Home";
import books from "./data/DummyBook";
import BookList from "./pages/BookList";
import Profile from "./pages/Profile";
import RentalPage from "./pages/RentalPage";
import LogoutPage from "./pages/LogoutPage";
import BookDetails from "./pages/BookDetails";
import AdminDashboard from "./pages/AdminDashboard";
import EditProfile from "./pages/EditProfile";


const App = () => {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<LoginPage />} />
<Route path="/signup" element={<RegisterPage />} />
<Route path="/home" element={<Home />} />
<Route path="/books" element={<BookList />} />
<Route path="/profile" element={<Profile />} />
<Route path="/rental" element={<RentalPage />} />
<Route path="/logout" element={<LogoutPage />} />
<Route path="/" element={<Home />} />
<Route path="/book/:id" element={<BookDetails />} />
<Route path="/profile" element={<Profile />} />
<Route path="/register" element={<RegisterPage />} />
<Route path="/admin/login" element={<adminLogin />} />
<Route path="/admin" element={<AdminDashboard />} />
<Route path="/admin/add-book" element={<addBook />} />
<Route path="/edit-profile" element={<EditProfile />} />


</Routes>
</BrowserRouter>
);
};
export default App;