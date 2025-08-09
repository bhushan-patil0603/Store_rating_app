import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import StoreList from '../components/StoreList';
import { api } from '../lib/api';

function UserDashboard() {
  const { user } = useContext(AuthContext);
  console.log(user)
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
    <div className="container mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Update Password</h2>
        <div className="flex space-x-4">
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="p-2 border rounded"
          />
          <button
            onClick={handleUpdatePassword}
            className="bg-blue-600 text-white p-2 rounded"
          >
            Update Password
          </button>
        </div>
      </div>
      <StoreList />
    </div>
  );
}

export default UserDashboard;