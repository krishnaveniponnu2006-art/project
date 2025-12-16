import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const RegisterPage = () => {
  const nav = useNavigate();

  // State
  const [user, setUser] = useState({
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    phone: "",
    password: "",
  });

  // Handle input
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form → Backend
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        user
      );

      alert("Registration successful!");
      nav("/login"); // ✅ redirect to login page

    } catch (error) {
      alert("Registration failed");
      console.error(error);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleRegister}
        className="bg-white w-full max-w-md p-8 rounded-xl shadow-lg"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-green-600">
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full border p-3 rounded-lg mb-4"
          required
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="place"
          placeholder="Place"
          className="w-full border p-3 rounded-lg mb-4"
          value={user.place}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          className="w-full border p-3 rounded-lg mb-4"
          value={user.age}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          required
          value={user.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="education"
          placeholder="Education"
          className="w-full border p-3 rounded-lg mb-4"
          value={user.education}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className="w-full border p-3 rounded-lg mb-4"
          value={user.phone}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-4"
          required
          value={user.password}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-gray-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Register
        </button>

        <p className="text-center mt-3 text-sm">
          Already have an account?{" "}
          <span
            className="text-green-600 cursor-pointer"
            onClick={() => nav("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
