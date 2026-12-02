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
    <div className="min-h-screen bg-[#fffaf8] text-[#594653]">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#fce4ec] via-[#fff0e8] to-[#eee7fa]">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">

          <span className="bg-white/70 text-pink-600 px-5 py-2 rounded-full text-sm font-medium">
            ✨ A little space for big ideas
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-9 leading-tight">
            Welcome to
            <span className="block text-pink-500">
              BlogBloom. 🌷
            </span>
          </h1>

          <p className="text-[#806d7a] text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            A cozy corner to share your thoughts, explore new ideas
            and turn little inspirations into beautiful stories.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <Link
              to="/create-blog"
              className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-3 rounded-full font-semibold shadow-md transition"
            >
              Start Writing ✍️
            </Link>

            <a
              href="#latest"
              className="bg-white/80 hover:bg-white text-pink-600 px-8 py-3 rounded-full font-semibold transition"
            >
              Explore Stories ♡
            </a>
          </div>

          <p className="text-pink-400 mt-12 text-2xl tracking-widest">
            ✿ &nbsp; ♡ &nbsp; ✿
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-7">

        {[
          ["✍️", "Write Freely", "Your thoughts deserve a beautiful place."],
          ["🌸", "Find Inspiration", "Discover fresh ideas and lovely stories."],
          ["💗", "Share Your World", "Connect through words and creativity."]
        ].map((item) => (
          <div
            key={item[1]}
            className="bg-white p-8 rounded-3xl border border-pink-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 text-center"
          >
            <div className="text-4xl mb-4">{item[0]}</div>
            <h3 className="font-bold text-xl text-[#594653]">
              {item[1]}
            </h3>
            <p className="text-[#a18d99] mt-3">
              {item[2]}
            </p>
          </div>
        ))}
      </section>

      {/* Latest Blogs */}
      <section id="latest" className="max-w-7xl mx-auto px-6 py-14">

        <div className="text-center mb-12">
          <p className="text-pink-400 font-bold tracking-widest text-sm">
            A LITTLE INSPIRATION
          </p>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#594653] mt-3">
            Latest Stories ♡
          </h2>

          <p className="text-[#a18d99] mt-3">
            Beautiful thoughts, creative minds and inspiring words.
          </p>

          <p className="text-pink-400 mt-4 font-medium">
            {blogs.length} lovely stories
          </p>
        </div>

        {loading ? (
          <p className="text-center py-16 text-pink-400">
            Loading lovely stories... 🌷
          </p>
        ) : blogs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-pink-100">
            <div className="text-5xl mb-4">📝</div>

            <h3 className="text-2xl font-bold text-[#594653]">
              Your story starts here!
            </h3>

            <p className="text-[#a18d99] mt-3">
              Be the first to share something beautiful.
            </p>

            <Link
              to="/create-blog"
              className="inline-block mt-6 bg-pink-400 text-white px-7 py-3 rounded-full hover:bg-pink-500 transition"
            >
              Create Your First Blog ♡
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-white rounded-3xl shadow-sm border border-pink-100 p-3 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <BlogCard blog={blog} />

                <Link
                  to={`/blog/${blog._id}`}
                  className="block text-center bg-pink-100 text-pink-600 rounded-full py-3 mx-2 mb-2 font-semibold hover:bg-pink-400 hover:text-white transition"
                >
                  Read Story →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#594653] text-pink-100 py-10 text-center">
        <h3 className="text-2xl font-bold mb-2">
          BlogBloom. 🌷
        </h3>

        <p className="text-pink-200">
          Create. Express. Inspire.
        </p>

        <p className="text-sm mt-5 text-pink-300">
          © 2026 BlogBloom. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;