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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-5 py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-10">

        <div className="text-center mb-8">
          <p className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
            Share your ideas
          </p>

          <h1 className="text-4xl font-extrabold text-slate-900 mt-2">
            Create a Blog
          </h1>

          <p className="text-gray-500 mt-3">
            Turn your thoughts into a story worth reading.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter an interesting title..."
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Your Story
            </label>

            <textarea
              name="content"
              placeholder="Start writing your blog here..."
              value={formData.content}
              onChange={handleChange}
              rows="12"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300"
          >
            Publish Your Blog →
          </button>

        </form>
      </div>
    </div>
  );
}

export default CreateBlog;