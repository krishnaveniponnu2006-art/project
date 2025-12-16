import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
const LogoutPage = () => {
const nav = useNavigate();
useEffect(() => {
// You can clear localStorage here if you store login data
// localStorage.removeItem("user");
setTimeout(() => {
nav("/");
}, 1500);
}, []);
return (
<div>
<Navbar />
<div className="flex justify-center items-center h-screen
bg-gray-100">
<div className="bg-white p-8 rounded-xl shadow-lg text-center">
<h2 className="text-3xl font-bold text-red-600 mb-4">Logging
Out...</h2>
<p className="text-lg text-gray-700">
You will be redirected to login page.
</p>
<div className="mt-6 w-10 h-10 border-4 border-blue-500
border-t-transparent rounded-full animate-spin mx-auto"></div>
</div>
</div>
</div>
);
};

export default LogoutPage;