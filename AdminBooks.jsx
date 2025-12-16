import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    API.get("/admin/books").then((res) => setBooks(res.data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="font-bold text-2xl">Manage Books</h2>

      <table className="w-full mt-4 border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Title</th>
            <th className="border p-2">Author</th>
            <th className="border p-2">Year</th>
            <th className="border p-2">Genre</th>
            <th className="border p-2">ISBN</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td className="border p-2">{b.title}</td>
              <td className="border p-2">{b.author}</td>
              <td className="border p-2">{b.year || "—"}</td>
              <td className="border p-2">{b.genre || "—"}</td>
              <td className="border p-2">{b.isbn || "—"}</td>
              <td className="border p-2">{b.availability}</td>
              <td className="border p-2">
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
