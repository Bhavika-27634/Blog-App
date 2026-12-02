import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateBlog() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post("/blogs", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog created successfully!");
      navigate("/my-blogs");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to create blog");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fce4ec] via-[#fffaf8] to-[#eee7fa] px-5 py-12">

      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg border border-pink-100 p-8 md:p-10">

        <div className="text-center mb-8">
          <p className="text-pink-500 font-semibold tracking-widest uppercase text-sm">
            YOUR CREATIVITY CORNER ♡
          </p>

          <h1 className="text-4xl font-extrabold text-[#594653] mt-3">
            Create a Blog 🌷
          </h1>

          <p className="text-[#a18d99] mt-3">
            Turn your beautiful thoughts into a story worth sharing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block font-semibold text-[#594653] mb-2">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Give your story a lovely title..."
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-pink-200 bg-[#fffaf8] rounded-2xl px-4 py-3 text-[#594653] outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#594653] mb-2">
              Your Story
            </label>

            <textarea
              name="content"
              placeholder="Let your thoughts flow... start writing here ♡"
              value={formData.content}
              onChange={handleChange}
              rows="12"
              required
              className="w-full border border-pink-200 bg-[#fffaf8] rounded-2xl px-4 py-3 text-[#594653] outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition resize-y"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-400 hover:bg-pink-500 text-white font-bold py-4 rounded-full shadow-md hover:shadow-lg transition duration-300"
          >
            Publish Your Story ♡
          </button>

        </form>

        <p className="text-center text-pink-300 mt-7 text-sm">
          ✿ Every little thought can become a beautiful story ✿
        </p>

      </div>
    </div>
  );
}

export default CreateBlog;