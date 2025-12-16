import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
return (
<nav className="bg-blue-600 text-white px-6 py-4 shadow-md flex
justify-between items-center">
<h1 className="text-xl font-bold tracking-wide">📚 Bookstore App</h1>
<div className="space-x-6 text-lg">
<Link to="/home" className="hover:text-yellow-300"> Home
</Link>




<Link to="/profile" className="hover:text-yellow-300"> Profile
</Link>
<Link to="/logout" className="hover:text-yellow-300">Logout</Link>
</div>
</nav>
);
};
export default Navbar;