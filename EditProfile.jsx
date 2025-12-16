import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    place: "",
    age: "",
    education: "",
    phone: "",
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (storedUser) {
      setForm(storedUser);
    } else {
      nav("/");
    }
  }, [nav]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("loggedInUser", JSON.stringify(form));
    nav("/profile"); // Go back after saving
  };

  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h2 className="text-3xl font-bold text-green-700 mb-4">Edit Profile</h2>

        <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-md space-y-4">
          {Object.keys(form).map((key) => (
            <div key={key}>
              <label className="font-semibold">{key.toUpperCase()}</label>
              <input
                type="text"
                name={key}
                value={form[key]}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg"
              />
            </div>
          ))}

          <button
            onClick={handleSave}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-800"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
