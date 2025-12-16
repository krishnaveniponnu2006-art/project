// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import DummyBook from "../data/DummyBook"


const AdminDashboard = () => {
  // Load users from localStorage
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  // Load books: if none in localStorage, use your defaultBooks
  const [books, setBooks] = useState( DummyBook);

  const [newBook, setNewBook] = useState({ title: "", author: "",year: "",genre: "",isbn: ""});

  // Save users to localStorage
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Save books to localStorage
  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  // Block / Unblock user
  const blockUser = (email) => {
    const updatedUsers = users.map((user) =>
      user.email === email ? { ...user, isBlocked: !user.isBlocked } : user
    );
    setUsers(updatedUsers);
  };

  // Delete user
  const deleteUser = (email) => {
    const updatedUsers = users.filter((user) => user.email !== email);
    setUsers(updatedUsers);
  };

  // Toggle rental status
  const toggleRental = (id) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, rented: !book.rented } : book
      )
    );
  };

  // Delete a book
  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Add a new book (simple version)
  const addBook = (e) => {
    e.preventDefault();
    if (newBook.title && newBook.author) {
      setBooks([
        ...books,
        {
          id: books.length + 1,
          title: newBook.title,
          author: newBook.author,
          rented: false,
          year: newBook.year,
          genre: newBook.genre,
          isbn: newBook.isbn,
          image: "https://picsum.photos/200/300",
        },
      ]);
      setNewBook({ title: "", author: "", year: "",genre: "",isbn: "" });
    }
  };

  const handleLogout = () => {
    window.location.href = "/";
  };

  return (
    <div>
      <Navbar />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Admin Dashboard</h1>

        {/* USERS SECTION */}
        <h2 className="text-2xl font-semibold mb-3">Users</h2>

        <table className="min-w-full border mb-8">
          <thead>
            <tr>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Blocked</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.email}>
                <td className="border px-4 py-2">{user.name}</td>
                <td className="border px-4 py-2">{user.email}</td>
                <td className="border px-4 py-2">{user.isBlocked ? "Yes" : "No"}</td>

                <td className="border px-4 py-2 space-x-2">
                  <button
                    className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700"
                    onClick={() => blockUser(user.email)}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>

                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    onClick={() => deleteUser(user.email)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ADD BOOK FORM */}
        <h2 className="text-2xl font-semibold mb-3">Add New Book</h2>

        <form
          onSubmit={addBook}
          className="mb-6 bg-gray-100 p-4 rounded shadow-md max-w-md"
        >
          <input
            type="text"
            placeholder="Book Title"
            className="border p-2 rounded w-full mb-2"
            value={newBook.title}
            onChange={(e) =>
              setNewBook({ ...newBook, title: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder="Author"
            className="border p-2 rounded w-full mb-2"
            value={newBook.author}
            onChange={(e) =>
              setNewBook({ ...newBook, author: e.target.value })
            }
            required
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

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add Book
          </button>
        </form>

        {/* BOOKS TABLE */}
        <h2 className="text-2xl font-semibold mb-3">Books List</h2>

        <table className="min-w-full border">
          <thead>
            <tr>
              <th className="border px-4 py-2">Image</th>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Author</th>
              <th className="border px-4 py-2">Year</th>
              <th className="border px-4 py-2">Genre</th>
              <th className="border px-4 py-2">ISBN</th>
              <th className="border px-4 py-2">Rented</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td className="border px-4 py-2">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-20 h-28 object-cover rounded"
                  />
                </td>

                <td className="border px-4 py-2">{book.title}</td>
                <td className="border px-4 py-2">{book.author}</td>
                <td className="border px-4 py-2">{book.year}</td>
                <td className="border px-4 py-2">{book.genre}</td>
                <td className="border px-4 py-2">{book.isbn}</td>

                <td className="border px-4 py-2">
                  {book.rented ? "Yes" : "No"}
                </td>

                <td className="border px-4 py-2 space-x-2">
                  <button
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                    onClick={() => toggleRental(book.id)}
                  >
                    Toggle Rental
                  </button>

                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                    onClick={() => deleteBook(book.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          className="mt-6 bg-yellow-600 text-white px-4 py-2 rounded hover:bg-pink-700"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
