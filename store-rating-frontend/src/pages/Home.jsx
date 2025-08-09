import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Welcome to Store Rating Platform
          </h1>
          <p className="text-lg sm:text-xl mb-6">
            Discover, rate, and review your favorite stores with ease.
          </p>
          {user ? (
            <Link
              to={`/${user.role}`}
              className="bg-white text-blue-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 transition"
            >
              Go to Your Dashboard
            </Link>
          ) : (
            <div className="space-x-4">
              <Link
                to="/login"
                className="bg-white text-blue-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-blue-500 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded shadow transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">
          Why Choose Our Platform?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow rounded-lg p-6 text-center hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">Discover Stores</h3>
            <p className="text-gray-600">
              Find top-rated stores near you with detailed reviews and ratings.
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">Leave Reviews</h3>
            <p className="text-gray-600">
              Share your experiences and help others make informed decisions.
            </p>
          </div>
          <div className="bg-white shadow rounded-lg p-6 text-center hover:shadow-lg transition">
            <h3 className="font-semibold text-lg mb-2">Track Favorites</h3>
            <p className="text-gray-600">
              Keep track of your favorite stores and get updates on them.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
