import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-[#fff9f5] text-[#594653] shadow-sm sticky top-0 z-50 border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-extrabold tracking-wide">
          Blog<span className="text-pink-400">Bloom.</span> 🌷
        </Link>

        <div className="flex gap-3 md:gap-7 items-center text-sm md:text-base font-medium">

          <Link to="/" className="hover:text-pink-500 transition">
            Home
          </Link>

          {token ? (
            <>
              <Link to="/my-blogs" className="hover:text-pink-500 transition">
                My Blogs
              </Link>

              <Link
                to="/create-blog"
                className="bg-pink-400 hover:bg-pink-500 text-white px-4 py-2 rounded-full transition shadow-sm"
              >
                + Create
              </Link>

              <button
                onClick={handleLogout}
                className="border border-pink-300 text-pink-500 hover:bg-pink-400 hover:text-white px-4 py-2 rounded-full transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-pink-500 transition">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-pink-400 hover:bg-pink-500 text-white px-5 py-2 rounded-full transition shadow-sm"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;