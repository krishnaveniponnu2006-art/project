import React from "react";
import Navbar from "../components/Navbar";
import booksData from "../data/DummyBook";   // Import your DummyBook data
import AdminDashboard from "./AdminDashboard";
const Home = () => {

  const books = booksData; // Use DummyBook data

  const openBook = (id) => {
    window.location.href = `/book/${id}`;
  };

  return (

    <div>
  
      <Navbar />

      {/* HERO SECTION */}
      <div className="p-8">
        <h1 className="text-5xl font-bold text-blue-700">Welcome to library</h1>
        <p className="mt-4 text-black text-4xl font-semibold">
          Rent and explore books easily...
        </p>
      </div>

      {/* BOOK LIST */}
      <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-cyan-200 p-4 shadow-lg rounded cursor-pointer hover:scale-105 transition"
            onClick={() => openBook(book.id)}
          >
            {/* BOOK IMAGE */}
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-60 object-cover rounded mb-3"
            />

            <h2 className="text-xl font-bold">{book.title}</h2>
            <p className="text-gray-700">Author: {book.author}</p>

            
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
