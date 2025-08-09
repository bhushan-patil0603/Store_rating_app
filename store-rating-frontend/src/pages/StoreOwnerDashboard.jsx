import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../lib/api';

function StoreOwnerDashboard() {
  const { user } = useContext(AuthContext);
  const [stores, setStores] = useState([]);
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    fetchStores();
  }, [user]);

  const fetchStores = async () => {
    try {
      const response = await api.get('/api/stores', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const ownerStores = response.data.filter(
        (store) => store.owner_id === user.id
      );
      setStores(ownerStores);
    } catch (error) {
      console.error('Error fetching stores:', error);
    }
  };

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
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Store Owner Dashboard
      </h1>

      {/* Update Password */}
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

      {/* My Stores */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Stores</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <div
            key={store.id}
            className="bg-white border border-gray-200 shadow-sm rounded-lg p-5 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-bold text-blue-700">{store.name}</h3>
            <p className="text-gray-600 mt-1">Address: {store.address}</p>
            <p className="text-gray-600">
              Average Rating:{' '}
              <span className="font-semibold">
                {store.average_rating
                  ? parseFloat(store.average_rating).toFixed(1)
                  : 'N/A'}
              </span>
            </p>
          </div>
        ))}
        {stores.length === 0 && (
          <p className="text-gray-500 italic col-span-full">
            You have no stores yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default StoreOwnerDashboard;
