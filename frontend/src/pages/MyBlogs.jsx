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
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-blue-600 font-semibold text-lg">
          Loading your blogs...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">

      <div className="max-w-7xl mx-auto">

        {/* Dashboard Header */}
        <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-900 text-white rounded-3xl p-8 md:p-12 mb-10 shadow-lg">

          <p className="text-blue-300 font-semibold tracking-widest text-sm">
            YOUR DASHBOARD
          </p>

          <h1 className="text-3xl md:text-5xl font-extrabold mt-3">
            My Blogs ✍️
          </h1>

          <p className="text-slate-300 mt-4">
            Manage your stories, update your content and share your ideas.
          </p>

          <div className="flex flex-wrap gap-4 mt-7">

            <div className="bg-white/10 rounded-xl px-6 py-4">
              <p className="text-blue-200 text-sm">Total Blogs</p>
              <p className="text-3xl font-bold">{blogs.length}</p>
            </div>

            <Link
              to="/create-blog"
              className="bg-blue-500 hover:bg-blue-600 px-6 py-4 rounded-xl font-bold transition flex items-center"
            >
              + Create New Blog
            </Link>

          </div>
        </div>

        {/* Blog List */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-900">
            Your Published Stories
          </h2>
          <p className="text-gray-500 mt-2">
            All your blogs in one place.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <div className="text-5xl mb-4">📝</div>

            <h3 className="text-2xl font-bold text-slate-800">
              No blogs yet!
            </h3>

            <p className="text-gray-500 mt-3">
              Start writing your first story today.
            </p>

            <Link
              to="/create-blog"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Create Your First Blog →
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >

                <div className="text-4xl mb-4">📖</div>

                <h2 className="text-xl font-bold text-slate-900 mb-3">
                  {blog.title}
                </h2>

                <p className="text-gray-600 leading-7 mb-6">
                  {blog.content.length > 150
                    ? blog.content.substring(0, 150) + "..."
                    : blog.content}
                </p>

                <div className="flex gap-3 border-t pt-5">

                  <Link
                    to={`/edit-blog/${blog._id}`}
                    className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                  >
                    ✏️ Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(blog._id)}
                    className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition font-semibold"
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