import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../libraryBg/log.jpg";  

const LoginPage = () => {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Check if admin login
    if (email === "admin@example.com" && password === "admin123") {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ email, name: "Admin", role: "admin" })
      );
      nav("/admin");
      return;
    }

    // Check normal user
    const savedUser = JSON.parse(localStorage.getItem("userInfo"));
    if (!savedUser) {
      setError("You are not registered! Please register first.");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ ...savedUser, role: "user" })
      );
      nav("/home");
    } else {
      setError("Incorrect email or password.");
    }
  };

  return (
    
    <div className="flex justify-center items-center w-full h-screen" 
    style={{
  backgroundImage: `url(${bg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}}
>

      
      <form
        onSubmit={handleLogin}
        className="bg-amber-50 bg-opacity-70 w-full max-w-md p-8 rounded-xl shadow-lg"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-amber-950">
          Login
        </h2>

        {error && <p className="text-red-600 text-center mb-3">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800">
          Login
        </button>

        <p className="text-center mt-4 text-2xl">
          Don't have an account?{" "}
          <span
            className="text-amber-700 cursor-pointer"
            onClick={() => nav("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
