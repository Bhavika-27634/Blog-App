import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog deleted successfully!");
      fetchMyBlogs();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete blog");
    }
  };

  const fetchMyBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/blogs", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const userId = JSON.parse(atob(token.split(".")[1])).userId;

      const myBlogs = response.data.filter(
        (blog) => blog.author?._id === userId
      );

      setBlogs(myBlogs);
    } catch (error) {
      console.error(error);
      alert("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fffaf8]">
        <p className="text-pink-500 font-semibold text-lg">
          Loading your stories... 🌷
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffaf8] px-6 py-12">
      <div className="max-w-7xl mx-auto">

        {/* Dashboard Header */}
        <div className="bg-gradient-to-br from-[#fce4ec] via-[#fff0e8] to-[#eee7fa] text-[#594653] rounded-3xl p-8 md:p-12 mb-10 shadow-sm">

          <p className="text-pink-500 font-semibold tracking-widest text-sm">
            YOUR LITTLE SPACE ♡
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold mt-3">
            My Blogs 🌷
          </h1>

          <p className="text-[#806d7a] mt-4">
            Your thoughts, your creativity, your beautiful stories.
          </p>

          <div className="flex flex-wrap gap-4 mt-7">
            <div className="bg-white/70 rounded-2xl px-6 py-4">
              <p className="text-pink-500 text-sm">Total Stories</p>
              <p className="text-3xl font-bold">{blogs.length}</p>
            </div>

            <Link
              to="/create-blog"
              className="bg-pink-400 hover:bg-pink-500 text-white px-6 py-4 rounded-full font-bold transition shadow-sm flex items-center"
            >
              + Create New Blog
            </Link>
          </div>
        </div>

        {/* Blog List */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-[#594653]">
            Your Published Stories ♡
          </h2>
          <p className="text-[#a18d99] mt-2">
            All your lovely creations in one place.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-pink-100">
            <div className="text-5xl mb-4">📝</div>

            <h3 className="text-2xl font-bold text-[#594653]">
              No stories yet!
            </h3>

            <p className="text-[#a18d99] mt-3">
              Start writing your first beautiful story today.
            </p>

            <Link
              to="/create-blog"
              className="inline-block mt-6 bg-pink-400 text-white px-7 py-3 rounded-full hover:bg-pink-500 transition"
            >
              Create Your First Blog ♡
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-3xl p-6 border border-pink-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="text-4xl mb-4">🌸</div>

                <h2 className="text-xl font-bold text-[#594653] mb-3">
                  {blog.title}
                </h2>

                <p className="text-[#907e89] leading-7 mb-6">
                  {blog.content.length > 150
                    ? blog.content.substring(0, 150) + "..."
                    : blog.content}
                </p>

                <div className="flex gap-3 border-t border-pink-100 pt-5">
                  <Link
                    to={`/edit-blog/${blog._id}`}
                    className="flex-1 text-center bg-pink-100 text-pink-600 py-2 rounded-full hover:bg-pink-400 hover:text-white transition font-semibold"
                  >
                    ✏️ Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="flex-1 bg-rose-100 text-rose-600 py-2 rounded-full hover:bg-rose-500 hover:text-white transition font-semibold"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBlogs;