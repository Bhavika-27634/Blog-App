import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function BlogDetails() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fffaf8]">
        <p className="text-pink-500 font-semibold text-lg">
          Loading your story... 🌷
        </p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fffaf8]">
        <div className="text-6xl mb-5">🥺</div>

        <h2 className="text-3xl font-bold text-[#594653]">
          Story Not Found
        </h2>

        <Link to="/" className="text-pink-500 mt-5 hover:underline">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffaf8] via-[#fff0f5] to-[#f5efff] px-4 py-12">

      <div className="max-w-4xl mx-auto">

        <Link
          to="/"
          className="inline-block text-pink-500 font-semibold mb-8 hover:text-pink-700 transition"
        >
          ← Back to Home
        </Link>

        <article className="bg-white rounded-3xl shadow-lg border border-pink-100 overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-br from-[#fce4ec] via-[#fff0e8] to-[#eee7fa] text-[#594653] px-8 py-14 md:px-12">

            <span className="bg-white/80 text-pink-500 px-4 py-2 rounded-full text-sm font-semibold">
              🌷 A BEAUTIFUL STORY
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold mt-7 leading-tight">
              {blog.title}
            </h1>

            <div className="flex items-center gap-3 mt-7">
              <div className="w-11 h-11 rounded-full bg-pink-200 text-pink-600 flex items-center justify-center font-bold text-xl">
                {blog.author?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>

              <div>
                <p className="text-sm text-[#a18d99]">
                  Written with love by
                </p>

                <p className="font-semibold text-[#594653]">
                  {blog.author?.name || "Unknown Author"}
                </p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="px-8 py-10 md:px-12 md:py-14">

            <div className="text-center text-pink-300 text-2xl mb-8">
              ✿ &nbsp; ♡ &nbsp; ✿
            </div>

            <p className="text-[#806d7a] text-lg leading-9 whitespace-pre-line">
              {blog.content}
            </p>

            <div className="border-t border-pink-100 mt-12 pt-8">
              <p className="text-pink-500 text-center font-semibold">
                ✨ Thank you for reading this story! ♡
              </p>
            </div>

          </div>
        </article>

        <div className="text-center mt-10">
          <Link
            to="/"
            className="inline-block bg-pink-400 hover:bg-pink-500 text-white px-8 py-3 rounded-full font-semibold shadow-md transition"
          >
            Explore More Stories →
          </Link>
        </div>

      </div>
    </div>
  );
}

export default BlogDetails;