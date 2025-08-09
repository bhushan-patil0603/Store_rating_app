import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import StoreList from '../components/StoreList';
import UserList from '../components/UserList';
import { api } from '../lib/api';

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'normal',
  });
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [owners, setOwners] = useState([]);

  useEffect(() => {
    fetchStats();
  }, [user]);

  const fetchStats = async () => {
    try {
      const [usersRes, storesRes, ratingsRes] = await Promise.all([
        api.get('/api/users', { headers: { Authorization: `Bearer ${user?.token}` } }),
        api.get('/api/stores', { headers: { Authorization: `Bearer ${user?.token}` } }),
        api.get('/api/ratings/store', { headers: { Authorization: `Bearer ${user?.token}` } }),
      ]);
      setStats({
        users: usersRes.data.length,
        stores: storesRes.data.length,
        ratings: ratingsRes.data.length,
      });
      setOwners(usersRes.data.filter(obj => obj.role === "store_owner"));
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleAddUser = async () => {
    try {
      await api.post('/api/users', newUser, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchStats();
      setNewUser({ name: '', email: '', password: '', address: '', role: 'normal' });
      alert("User Created Successfuly");
    } catch (error) {
      console.error('Error adding user:', error);
    }
  };

  const handleAddStore = async () => {
    try {
      await api.post('/api/stores', newStore, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchStats();
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
      alert("Store Added Successfuliy");
    } catch (error) {
      console.error('Error adding store:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Dashboard Header */}
      <h1 className="text-3xl font-bold mb-8 text-blue-700">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Total Users", value: stats.users },
          { label: "Total Stores", value: stats.stores },
          { label: "Total Ratings", value: stats.ratings },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="bg-blue-50 border border-blue-200 shadow-sm p-6 rounded-xl text-center"
          >
            <h3 className="font-semibold text-lg text-blue-600">{stat.label}</h3>
            <p className="text-2xl font-bold text-blue-800 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Add New User */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">Add New User</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <input
            type="password"
            placeholder="Password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <input
            type="text"
            placeholder="Address"
            value={newUser.address}
            onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="normal">Normal</option>
            <option value="admin">Admin</option>
            <option value="store_owner">Store Owner</option>
          </select>
          <button
            onClick={handleAddUser}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Add User
          </button>
        </div>
      </div>

      {/* Add New Store */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">Add New Store</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Name"
            value={newStore.name}
            onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <input
            type="email"
            placeholder="Email"
            value={newStore.email}
            onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <input
            type="text"
            placeholder="Address"
            value={newStore.address}
            onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          />
          <select
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={newStore.ownerId}
            onChange={(e) => setNewStore({ ...newStore, ownerId: e.target.value })}
          >
            <option value="">Select Owner Id</option>
            {owners.map((owner) => (
              <option key={owner.id} value={owner.id}>{owner.id}</option>
            ))}
          </select>
          <button
            onClick={handleAddStore}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Add Store
          </button>
        </div>
      </div>

      {/* Store List */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">Stores</h2>
      <div className="bg-white shadow rounded-lg p-4 mb-8">
        <StoreList />
      </div>

      {/* User List */}
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">Users</h2>
      <div className="bg-white shadow rounded-lg p-4">
        <UserList />
      </div>
    </div>
  );
}

export default AdminDashboard;
