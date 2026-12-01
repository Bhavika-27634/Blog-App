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
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-blue-600 font-semibold text-lg">
          Loading article...
        </p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-3xl font-bold text-slate-800">
          Blog Not Found
        </h2>
        <Link to="/" className="text-blue-600 mt-5 hover:underline">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">

      <div className="max-w-4xl mx-auto">

        <Link
          to="/"
          className="inline-block text-blue-600 font-semibold mb-8 hover:text-blue-800 transition"
        >
          ← Back to Home
        </Link>

        <article className="bg-white rounded-3xl shadow-lg overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-900 text-white px-8 py-14 md:px-12">

            <span className="bg-blue-500/20 text-blue-200 px-4 py-2 rounded-full text-sm font-semibold">
              📖 BLOG ARTICLE
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold mt-7 leading-tight">
              {blog.title}
            </h1>

            <div className="flex items-center gap-3 mt-7">
              <div className="w-11 h-11 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xl">
                {blog.author?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>

              <div>
                <p className="text-sm text-blue-200">
                  Written by
                </p>
                <p className="font-semibold">
                  {blog.author?.name || "Unknown Author"}
                </p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="px-8 py-10 md:px-12 md:py-14">

            <p className="text-gray-700 text-lg leading-9 whitespace-pre-line">
              {blog.content}
            </p>

            <div className="border-t border-gray-200 mt-12 pt-7">
              <p className="text-slate-500 text-center font-medium">
                ✨ Thank you for reading!
              </p>
            </div>

          </div>
        </article>

      </div>
    </div>
  );
}

export default BlogDetails;