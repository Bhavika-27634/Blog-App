function BlogCard({ blog }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden group">

      {/* Card Image */}
      <div className="h-48 bg-gradient-to-br from-indigo-500 via-blue-400 to-sky-300 flex items-center justify-center relative overflow-hidden">
        <span className="text-7xl group-hover:scale-125 transition duration-500">
          📖
        </span>

        <span className="absolute top-4 left-4 bg-white/90 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
          BLOG ARTICLE
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6">

        <h2 className="text-xl font-extrabold text-slate-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition">
          {blog.title}
        </h2>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            {blog.author?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>

          <div>
            <p className="text-xs text-gray-400">Written by</p>
            <p className="text-sm font-semibold text-slate-700">
              {blog.author?.name || "Unknown Author"}
            </p>
          </div>
        </div>

        <p className="text-gray-600 leading-7 line-clamp-3">
          {blog.content}
        </p>

        <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between items-center">
          <span className="text-sm text-blue-600 font-semibold">
            Explore Story
          </span>

          <span className="text-xl text-blue-600">
            →
          </span>
        </div>

      </div>
    </div>
  );
}

export default BlogCard;