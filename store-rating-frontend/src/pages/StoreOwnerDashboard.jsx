import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../lib/api';

function StoreOwnerDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stores, setStores] = useState([]);
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'store_owner') {
      navigate('/login');
    } else {
      fetchStores();
    }
  }, [user, navigate]);

  const fetchStores = async () => {
    try {
      const response = await api.get('/api/stores', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const ownerStores = response.data.filter((store) => store.owner_id === user.id);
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
    <div className="container mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Store Owner Dashboard</h1>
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
      <h2 className="text-xl font-bold mb-2">My Stores</h2>
      {stores.map((store) => (
        <div key={store.id} className="mb-4 p-4 border rounded">
          <h3 className="font-bold">{store.name}</h3>
          <p>Address: {store.address}</p>
          <p>Average Rating: {store.average_rating ? store.average_rating.toFixed(1) : 'N/A'}</p>
        </div>
      ))}
    </div>
  );
}

export default StoreOwnerDashboard;