import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import api from "../services/api";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get("/blogs");
        setBlogs(response.data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-950 via-indigo-950 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <span className="bg-blue-500/20 text-blue-200 px-4 py-2 rounded-full text-sm">
            ✨ Welcome to BlogApp
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-8 max-w-3xl leading-tight">
            Where Every Story
            <span className="text-blue-400"> Matters.</span>
          </h1>

          <p className="text-slate-300 text-lg mt-6 max-w-2xl leading-relaxed">
            Share your ideas, express your creativity and discover
            inspiring stories from our blogging community.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              to="/create-blog"
              className="bg-blue-500 hover:bg-blue-600 px-7 py-3 rounded-xl font-semibold transition"
            >
              Start Writing →
            </Link>

            <a
              href="#latest"
              className="border border-white/40 hover:bg-white/10 px-7 py-3 rounded-xl font-semibold transition"
            >
              Explore Blogs
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        {[
          ["✍️", "Share Your Ideas", "Create and publish your own stories."],
          ["🌍", "Explore Stories", "Discover ideas from other writers."],
          ["💡", "Get Inspired", "Learn something new with every article."]
        ].map((item) => (
          <div key={item[1]} className="bg-white p-7 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-3xl mb-4">{item[0]}</div>
            <h3 className="font-bold text-xl text-slate-800">{item[1]}</h3>
            <p className="text-slate-500 mt-2">{item[2]}</p>
          </div>
        ))}
      </section>

      {/* Latest Blogs */}
      <section id="latest" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-9">
          <div>
            <p className="text-blue-600 font-bold tracking-widest text-sm">
              OUR COMMUNITY
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
              Latest Stories
            </h2>
            <p className="text-slate-500 mt-2">
              Fresh ideas and stories waiting to be explored.
            </p>
          </div>

          <span className="text-slate-500 font-medium">
            {blogs.length} Articles
          </span>
        </div>

        {loading ? (
          <p className="text-center py-16 text-slate-500">
            Loading stories...
          </p>
        ) : blogs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <div className="text-5xl mb-4">📝</div>
            <h3 className="text-2xl font-bold text-slate-800">
              No stories yet!
            </h3>
            <p className="text-slate-500 mt-3">
              Be the first person to share something amazing.
            </p>
            <Link
              to="/create-blog"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Create Your First Blog →
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <BlogCard blog={blog} />

                <Link
                  to={`/blog/${blog._id}`}
                  className="block text-center bg-slate-900 text-white rounded-xl py-3 mx-2 mb-2 font-semibold hover:bg-blue-600 transition"
                >
                  Read Article →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-9 text-center">
        <h3 className="text-white text-xl font-bold mb-2">
          BlogApp
        </h3>
        <p>Share your thoughts. Inspire the world.</p>
        <p className="text-sm mt-4">
          © 2026 BlogApp. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;