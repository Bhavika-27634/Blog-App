import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-5 py-12">

      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-center text-white">

          <div className="w-24 h-24 mx-auto rounded-full bg-white text-blue-700 flex items-center justify-center text-4xl font-extrabold shadow-lg">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <h1 className="text-3xl font-extrabold mt-5">
            My Profile
          </h1>

          <p className="text-blue-100 mt-2">
            Welcome to your BlogApp account
          </p>

        </div>

        {/* Profile Details */}
        <div className="p-8 md:p-10 space-y-7">

          <div>
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
              Full Name
            </p>

            <p className="text-xl font-bold text-slate-800 mt-2">
              {user?.name || "Not available"}
            </p>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
              Email Address
            </p>

            <p className="text-xl font-bold text-slate-800 mt-2 break-all">
              {user?.email || "Not available"}
            </p>
          </div>

          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <p className="text-blue-800 font-semibold">
              ✨ Happy Blogging!
            </p>

            <p className="text-gray-600 text-sm mt-1">
              Keep sharing your thoughts, stories, and ideas with the world.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;