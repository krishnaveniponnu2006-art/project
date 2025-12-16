import React, { useState } from "react";
import { useParams } from "react-router-dom";
import books from "../data/DummyBook";

const BookDetails = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  // Rent state (simple local state)
  const [isRented, setIsRented] = useState(false);

  if (!book) {
    return <h2 className="text-center text-red-600 text-3xl">Book Not Found</h2>;
  }

  const handleRent = () => {
    setIsRented(true);
    alert(`You have rented "${book.title}"`);
  };

  return (
    <div className="p-10 space-y-6">

      {/* BOOK TITLE */}
      <h1 className="text-4xl font-bold text-blue-700">{book.title}</h1>

      {/* AUTHOR */}
      <p className="text-xl">
        <strong>Author:</strong> {book.author}
      </p>

      {/* EXTRA FIELDS */}
      {book.year && (
        <p className="text-lg">
          <strong>Year:</strong> {book.year}
        </p>
      )}

      {book.genre && (
        <p className="text-lg">
          <strong>Genre:</strong> {book.genre}
        </p>
      )}

      {book.isbn && (
        <p className="text-lg">
          <strong>ISBN:</strong> {book.isbn}
        </p>
      )}

      {/* DESCRIPTION */}
      <p className="text-lg">
        <strong>Description: </strong>
        A wonderful book available in the library."Dive into a captivating journey where every page 
        reveals new adventures, unexpected twists, and memorable characters. This book invites readers 
        to explore a world full of imagination, knowledge, and inspiration, offering a story that stays
         with you long after the last page is turned."
      </p>

      {/* RENT BUTTON */}
      <button
        onClick={handleRent}
        disabled={isRented}
        className={`px-6 py-3 rounded-xl text-white font-semibold transition ${
          isRented
            ? "bg-gray-500 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {isRented ? "Rented ✔" : "Rent Book"}
      </button>

      {/* BACK BUTTON */}
      <button
        onClick={() => window.history.back()}
        className="ml-4 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        Go Back
      </button>
    </div>
  );
};

export default BookDetails;
