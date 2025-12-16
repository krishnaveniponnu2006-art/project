import React, { useState } from "react";
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";
import booksData from "../data/DummyBook";

const BookList = () => {
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : booksData;
  });

  const handleLike = (id) => {
    const updated = books.map((book) =>
      book.id === id ? { ...book, liked: !book.liked } : book
    );

    setBooks(updated);
    localStorage.setItem("books", JSON.stringify(updated));
  };

  const handleRentRequest = (id) => {
    const updated = books.map((book) =>
      book.id === id ? { ...book, available: false } : book
    );

    setBooks(updated);
    localStorage.setItem("books", JSON.stringify(updated));

    alert("Your rent request has been submitted!");
  };

  return (
    <div className="bg-yellow-600 min-h-screen">
      <Navbar />
      <h1 className="text-3xl font-bold text-center mt-6 mb-4 text-blue-700">
        📚 Book List
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-8">
        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            isbn={book.isbn}
            image={book.image}
            available={book.available}
            liked={book.liked}
            onLike={() => handleLike(book.id)}
            onRent={() => handleRentRequest(book.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;
