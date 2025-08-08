import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import StoreList from '../components/StoreList';
import UserList from '../components/UserList';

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
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '' });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    } else {
      fetchStats();
    }
  }, [user, navigate]);

  const fetchStats = async () => {
    try {
      const [usersRes, storesRes, ratingsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/users', { headers: { Authorization: `Bearer ${user.token}` } }),
        axios.get('http://localhost:5000/api/stores', { headers: { Authorization: `Bearer ${user.token}` } }),
        axios.get('http://localhost:5000/api/ratings/store/0', { headers: { Authorization: `Bearer ${user.token}` } }),
      ]);
      setStats({
        users: usersRes.data.length,
        stores: storesRes.data.length,
        ratings: ratingsRes.data.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleAddUser = async () => {
    try {
      await axios.post('/api/users', newUser, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchStats();
      setNewUser({ name: '', email: '', password: '', address: '', role: 'normal' });
    } catch (error) {
      console.error('Error adding user:', error);
    }
  };

  const handleAddStore = async () => {
    try {
      await axios.post('/api/stores', newStore, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchStats();
      setNewStore({ name: '', email: '', address: '' });
    } catch (error) {
      console.error('Error adding store:', error);
    }
  };

  return (
    <div className="container mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded">
          <h3 className="font-bold">Total Users</h3>
          <p>{stats.users}</p>
        </div>
        <div className="bg-blue-100 p-4 rounded">
          <h3 className="font-bold">Total Stores</h3>
          <p>{stats.stores}</p>
        </div>
        <div className="bg-blue-100 p-4 rounded">
          <h3 className="font-bold">Total Ratings</h3>
          <p>{stats.ratings}</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Add New User</h2>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={newUser.password}
            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Address"
            value={newUser.address}
            onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
            className="p-2 border rounded"
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            className="p-2 border rounded"
          >
            <option value="normal">Normal</option>
            <option value="admin">Admin</option>
            <option value="store_owner">Store Owner</option>
          </select>
          <button
            onClick={handleAddUser}
            className="bg-blue-600 text-white p-2 rounded"
          >
            Add User
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Add New Store</h2>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Name"
            value={newStore.name}
            onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={newStore.email}
            onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Address"
            value={newStore.address}
            onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
            className="p-2 border rounded"
          />
          <button
            onClick={handleAddStore}
            className="bg-blue-600 text-white p-2 rounded"
          >
            Add Store
          </button>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-2">Stores</h2>
      <StoreList user={user} />

      <h2 className="text-xl font-bold mb-2 mt-8">Users</h2>
      <UserList user={user} />
    </div>
  );
}

export default AdminDashboard;