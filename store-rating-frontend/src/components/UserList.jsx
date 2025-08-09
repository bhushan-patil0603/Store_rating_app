import { useState, useEffect, useContext } from 'react';
import { api } from '../lib/api';
import { AuthContext } from '../context/AuthContext';

function UserList() {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState({ name: '', email: '', address: '', role: '' });
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  useEffect(() => {
    fetchUsers();
  }, [search, sort]);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/api/users', {
        params: {
          name: search.name,
          email: search.email,
          address: search.address,
          role: search.role,
          sortBy: sort.field,
          sortOrder: sort.order,
        },
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleSort = (field) => {
    setSort({
      field,
      order: sort.field === field && sort.order === 'asc' ? 'desc' : 'asc',
    });
  };

  return (
    <div className="container mx-auto mt-8">
      <div className="mb-4 flex space-x-4">
        <input
          type="text"
          placeholder="Search by name"
          value={search.name}
          onChange={(e) => setSearch({ ...search, name: e.target.value })}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Search by email"
          value={search.email}
          onChange={(e) => setSearch({ ...search, email: e.target.value })}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
          className="p-2 border rounded"
        />
        <select
          value={search.role}
          onChange={(e) => setSearch({ ...search, role: e.target.value })}
          className="p-2 border rounded"
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="normal">Normal</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th onClick={() => handleSort('name')} className="p-2 cursor-pointer">Name</th>
            <th onClick={() => handleSort('email')} className="p-2 cursor-pointer">Email</th>
            <th onClick={() => handleSort('address')} className="p-2 cursor-pointer">Address</th>
            <th onClick={() => handleSort('role')} className="p-2 cursor-pointer">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b">
              <td className="p-2">{u.name}</td>
              <td className="p-2">{u.email}</td>
              <td className="p-2">{u.address}</td>
              <td className="p-2">{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
