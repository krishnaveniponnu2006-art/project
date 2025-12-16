import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");
  const [isbn, setISBN] = useState("");
  const nav = useNavigate();


  const handleAdd = (e) => {
    e.preventDefault();

    const existingBooks = JSON.parse(localStorage.getItem("books")) || [];

    const newBook = {
      id: Date.now(),
      title,
      author,
      year,
      genre,
      isbn,
      rented: false,
    };
    

    localStorage.setItem("books", JSON.stringify([...existingBooks, newBook]));

    nav("/admin/dashboard");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleAdd}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-green-600">
          Add New Book
        </h2>

        <input
          type="text"
          placeholder="Book Title"
          className="w-full border p-3 rounded-lg mb-4"
          required
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author Name"
          className="w-full border p-3 rounded-lg mb-4"
          required
          onChange={(e) => setAuthor(e.target.value)}
        />
       <input
          type="text"
          placeholder="year"
          className="w-full border p-3 rounded-lg mb-4"
          required
          onChange={(e) => setYear(e.target.value)}
        />
        <input
          type="text"
          placeholder="genre"
          className="w-full border p-3 rounded-lg mb-4"
          required
          onChange={(e) => setGenre(e.target.value)}
        />
        <input
          type="text"
          placeholder="isbn"
          className="w-full border p-3 rounded-lg mb-4"
          required
          onChange={(e) => setISBN(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBook;
