import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import StoreList from '../components/StoreList';
import { api } from '../lib/api';

function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [newPassword, setNewPassword] = useState('');

  const handleUpdatePassword = async () => {
    try {
      await api.put(
        '/api/users/password',
        { newPassword },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setNewPassword('');
      alert('Password updated successfully');
    } catch (error) {
      console.error('Error updating password:', error);
    }
  };

  return (
    <div className="container mx-auto mt-8 px-4 sm:px-6 lg:px-8">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6">User Dashboard</h1>

      {/* Update Password Section */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Update Password
        </h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleUpdatePassword}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded transition"
          >
            Update Password
          </button>
        </div>
      </div>

      {/* Store List */}
      <div className="bg-white shadow-md rounded-lg p-6">
        <StoreList />
      </div>
    </div>
  );
}

export default UserDashboard;
