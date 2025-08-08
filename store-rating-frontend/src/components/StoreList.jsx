import { useState, useEffect } from 'react';
import axios from 'axios';
import RatingForm from './RatingForm';

function StoreList({ user }) {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  useEffect(() => {
    fetchStores();
  }, [search, sort]);

  const fetchStores = async () => {
    try {
      const response = await axios.get('/api/stores', {
        params: {
          name: search.name,
          address: search.address,
          sortBy: sort.field,
          sortOrder: sort.order,
        },
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setStores(response.data);
    } catch (error) {
      console.error('Error fetching stores:', error);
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
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
          className="p-2 border rounded"
        />
      </div>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th onClick={() => handleSort('name')} className="p-2 cursor-pointer">Name</th>
            <th onClick={() => handleSort('address')} className="p-2 cursor-pointer">Address</th>
            <th onClick={() => handleSort('average_rating')} className="p-2 cursor-pointer">Rating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id} className="border-b">
              <td className="p-2">{store.name}</td>
              <td className="p-2">{store.address}</td>
              <td className="p-2">{store.average_rating ? store.average_rating.toFixed(1) : 'N/A'}</td>
              <td className="p-2">
                {user.role === 'normal' && (
                  <RatingForm storeId={store.id} user={user} onRatingSubmitted={fetchStores} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StoreList;