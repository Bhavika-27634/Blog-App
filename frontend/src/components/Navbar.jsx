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
    <nav className="bg-slate-950 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link to="/" className="text-2xl font-extrabold tracking-wide">
          Blog<span className="text-blue-400">App.</span>
        </Link>

        <div className="flex gap-3 md:gap-7 items-center text-sm md:text-base font-medium">

          <Link
            to="/"
            className="hover:text-blue-400 transition"
          >
            Home
          </Link>

          {token ? (
            <>
              <Link
                to="/my-blogs"
                className="hover:text-blue-400 transition"
              >
                My Blogs
              </Link>

              <Link
                to="/create-blog"
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition"
              >
                + Create
              </Link>

              <button
                onClick={handleLogout}
                className="border border-red-400 text-red-300 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-blue-400 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition"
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