import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear cookies/JWT, clear user state, etc.
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-green-500 via-green-600 to-green-700 p-4 text-white flex justify-between items-center">
      <Link
        to="/"
        className="font-bold text-3xl shadow-lg hover:scale-110 hover:text-green-300 transition-all duration-300"
      >
        JobPortal
      </Link>
      <div className="flex items-center space-x-6">
        {!user && (
          <>
            <Link
              to="/login"
              className="text-lg hover:underline hover:scale-105 hover:text-green-300 transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-lg hover:underline hover:scale-105 hover:text-green-300 transition-all duration-300"
            >
              Register
            </Link>
          </>
        )}
        {user && (
          <>
            {(user.role === "recruiter" || user.role === "admin") && (
              <>
                <Link
                  to="/post-job"
                  className="text-lg shadow-md hover:scale-110 hover:text-green-300 transition-all duration-300"
                >
                  Post Job
                </Link>
                <Link
                  to="/admin-jobs"
                  className="text-lg shadow-md hover:scale-110 hover:text-green-300 transition-all duration-300"
                >
                  Manage Jobs
                </Link>
              </>
            )}
            <button
              onClick={handleLogout}
              className="text-lg shadow-md hover:scale-110 hover:text-green-300 transition-all duration-300"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
