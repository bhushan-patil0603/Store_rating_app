import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 shadow-md">
      <div className="container mx-auto flex flex-wrap justify-between items-center px-4 py-3">
        <Link
          to="/"
          className="text-white text-2xl font-bold tracking-wide hover:text-indigo-200 transition"
        >
          Store Rating
        </Link>

        <div className="flex flex-wrap items-center gap-3 mt-2 md:mt-0">
          {user ? (
            <>
              <span className="text-white text-sm md:text-base">
                Welcome, <span className="font-semibold">{user.name}</span>
              </span>
              <Link
                to={`/${user.role}`}
                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm rounded-md shadow-sm transition"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 hover:bg-red-400 text-white text-sm rounded-md shadow-sm transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm rounded-md shadow-sm transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-green-500 hover:bg-green-400 text-white text-sm rounded-md shadow-sm transition"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
