import { useEffect, useState } from "react";
import API from "../services/api";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/admin/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="font-bold text-2xl">Manage Users</h2>

      {users.map((u) => (
        <div key={u.id} className="border p-3 mt-3 flex justify-between">
          <p>{u.name} — {u.email}</p>
          <button className="bg-red-600 text-white px-3">Block</button>
        </div>
      ))}
    </div>
  );
}
