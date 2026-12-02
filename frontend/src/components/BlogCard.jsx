function BlogCard({ blog }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden group">

      {/* Card Image */}
      <div className="h-48 bg-gradient-to-br from-[#fce4ec] via-[#f8dce9] to-[#eee7fa] flex items-center justify-center relative overflow-hidden">
        <span className="text-7xl group-hover:scale-125 transition duration-500">
          🌷
        </span>

        <span className="absolute top-4 left-4 bg-white/90 text-pink-500 text-xs font-bold px-3 py-1 rounded-full">
          ✨ BLOG STORY
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6">

        <h2 className="text-xl font-extrabold text-[#594653] mb-3 line-clamp-2 group-hover:text-pink-500 transition">
          {blog.title}
        </h2>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-9 h-9 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold">
            {blog.author?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>

          <div>
            <p className="text-xs text-[#b6a3ae]">Written by</p>
            <p className="text-sm font-semibold text-[#806d7a]">
              {blog.author?.name || "Unknown Author"}
            </p>
          </div>
        </div>

        <p className="text-[#907e89] leading-7 line-clamp-3">
          {blog.content}
        </p>

        <div className="border-t border-pink-100 mt-5 pt-4 flex justify-between items-center">
          <span className="text-sm text-pink-500 font-semibold">
            Explore Story
          </span>

          <span className="text-xl text-pink-400 group-hover:translate-x-1 transition">
            →
          </span>
        </div>

      </div>
    </div>
  );
}

export default BlogCard;