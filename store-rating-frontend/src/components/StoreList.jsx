import { useState, useEffect, useContext } from 'react';
import RatingForm from './RatingForm';
import { api } from '../lib/api';
import { AuthContext } from '../context/AuthContext';

function StoreList() {
  const { user } = useContext(AuthContext);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: '', address: '' });
  const [sort, setSort] = useState({ field: 'name', order: 'asc' });

  useEffect(() => {
    fetchStores();
  }, [search, sort]);

  const fetchStores = async () => {
    try {
      const response = await api.get('/api/stores', {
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
  console.log("stores", stores)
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
            <th onClick={() => handleSort('average_rating')} className="p-2 cursor-pointer">AVG Rating</th>
            {user.role === 'normal' && (
              <th>My Rating</th>
            )}
          </tr>
        </thead>
        <tbody>
          {stores.map((store) => (
            <tr key={store.id} className="border-b">
              <td className="p-2 text-center">{store.name}</td>
              <td className="p-2 text-center">{store.address}</td>
              <td className="p-2 text-center">{store.average_rating ? parseFloat(store.average_rating).toFixed(1) : 'N/A'}</td>
              {user.role === 'normal' && (
                <td className="p-2 text-center">
                  <RatingForm storeId={store.id} user={user} onRatingSubmitted={fetchStores} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StoreList;