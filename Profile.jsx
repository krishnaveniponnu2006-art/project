import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const nav = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser || loggedInUser.role === "admin") {
      nav("/");
      return;
    }

    setUser(loggedInUser);
  }, [nav]);

  const handleEdit = () => {
    nav("/edit-profile");
  };

  if (!user) return null;

  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">My Profile</h2>
        <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md space-y-2">
          <p className="text-lg"><strong>Name:</strong> {user.name}</p>
          <p className="text-lg"><strong>Email:</strong> {user.email}</p>
          <p className="text-lg"><strong>Place:</strong> {user.place}</p>
          <p className="text-lg"><strong>Age:</strong> {user.age}</p>
          <p className="text-lg"><strong>Education:</strong> {user.education}</p>
          <p className="text-lg"><strong>Phone:</strong> {user.phone}</p>

          <button
            onClick={handleEdit}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
