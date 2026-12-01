import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditBlog() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get(`/blogs/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setFormData({
          title: response.data.title,
          content: response.data.content,
        });
      } catch (error) {
        console.error(error);
        alert("Failed to fetch blog");
      }
    };

    fetchBlog();
  }, [id]);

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

      await api.put(`/blogs/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog updated successfully!");
      navigate("/my-blogs");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to update blog");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-5 py-12">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-10">

        <div className="text-center mb-8">
          <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm">
            Improve your story
          </p>

          <h1 className="text-4xl font-extrabold text-slate-900 mt-2">
            Edit Your Blog
          </h1>

          <p className="text-gray-500 mt-3">
            Make changes, refine your ideas, and update your story.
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
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter blog title..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Blog Content
            </label>

            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="12"
              required
              placeholder="Edit your story here..."
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition duration-300"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => navigate("/my-blogs")}
              className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl transition duration-300"
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditBlog;