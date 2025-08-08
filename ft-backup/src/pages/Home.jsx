import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="container mx-auto mt-8">
      <h1 className="text-3xl font-bold mb-4">Welcome to Store Rating Platform</h1>
      {user ? (
        <p>
          Go to your{' '}
          <Link to={`/${user.role}`} className="text-blue-600">
            Dashboard
          </Link>
        </p>
      ) : (
        <p>
          Please <Link to="/login" className="text-blue-600">Login</Link> or{' '}
          <Link to="/signup" className="text-blue-600">Signup</Link> to continue
        </p>
      )}
    </div>
  );
}

export default Home;