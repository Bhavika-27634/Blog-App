import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", formData);

      login(response.data.user, response.data.token);

      alert("Login successful!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fce4ec] via-[#fffaf8] to-[#eee7fa] flex items-center justify-center px-4 py-12">

      <div className="bg-white w-full max-w-md p-8 md:p-10 rounded-3xl shadow-lg border border-pink-100">

        <div className="text-center mb-8">
          <div className="text-5xl mb-4">🌷</div>

          <p className="text-pink-500 text-sm font-semibold tracking-widest">
            WELCOME TO BLOGBLOOM
          </p>

          <h1 className="text-3xl font-extrabold text-[#594653] mt-3">
            Welcome Back!
          </h1>

          <p className="text-[#a18d99] mt-2">
            Login and continue your beautiful blogging journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-[#594653] mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-pink-200 bg-[#fffaf8] rounded-2xl px-4 py-3 text-[#594653] focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#594653] mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border border-pink-200 bg-[#fffaf8] rounded-2xl px-4 py-3 text-[#594653] focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-400 text-white py-3 rounded-full font-bold hover:bg-pink-500 hover:shadow-lg transition duration-300"
          >
            Login ♡
          </button>

        </form>

        <p className="text-center text-[#a18d99] mt-7">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-pink-500 font-bold hover:underline"
          >
            Register
          </Link>
        </p>

        <p className="text-center text-pink-300 mt-6 text-sm">
          ✿ Happy to have you here ✿
        </p>

      </div>
    </div>
  );
}

export default Login;