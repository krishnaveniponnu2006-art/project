import React from "react";
import Navbar from "../components/Navbar";
const RentalPage = () => {
return (
<div>
<Navbar />
<div className="p-8">
<h2 className="text-2xl font-bold text-blue-700">Book Rental</h2>
<p className="mt-4 text-lg">Select a book to rent.</p>
</div>
</div>
);
};
export default RentalPage;