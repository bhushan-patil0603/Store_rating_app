import { useState, useEffect, useContext } from "react";
import RatingForm from "./RatingForm";
import { api } from "../lib/api";
import { AuthContext } from "../context/AuthContext";

function StoreList() {
  const { user } = useContext(AuthContext);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState({ name: "", address: "" });
  const [sort, setSort] = useState({ field: "name", order: "asc" });

  useEffect(() => {
    fetchStores();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, sort]);

  const fetchStores = async () => {
    try {
      const response = await api.get("/api/stores", {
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
      console.error("Error fetching stores:", error);
    }
  };

  const handleSort = (field) => {
    setSort({
      field,
      order: sort.field === field && sort.order === "asc" ? "desc" : "asc",
    });
  };

  return (
    <div className="container mx-auto mt-8 px-4">
      {/* Search Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by name"
          value={search.name}
          onChange={(e) => setSearch({ ...search, name: e.target.value })}
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />
        <input
          type="text"
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="w-full text-sm text-left text-slate-600">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th
                onClick={() => handleSort("name")}
                className="px-4 py-3 cursor-pointer hover:bg-indigo-500 transition"
              >
                Name
              </th>
              <th
                onClick={() => handleSort("address")}
                className="px-4 py-3 cursor-pointer hover:bg-indigo-500 transition"
              >
                Address
              </th>
              <th
                onClick={() => handleSort("average_rating")}
                className="px-4 py-3 cursor-pointer hover:bg-indigo-500 transition"
              >
                AVG Rating
              </th>
              {user.role === "normal" && <th className="px-4 py-3">My Rating</th>}
            </tr>
          </thead>
          <tbody>
            {stores.length > 0 ? (
              stores.map((store) => (
                <tr
                  key={store.id}
                  className="border-b hover:bg-slate-50 transition"
                >
                  <td className="px-4 py-3">{store.name}</td>
                  <td className="px-4 py-3">{store.address}</td>
                  <td className="px-4 py-3">
                    {store.average_rating
                      ? parseFloat(store.average_rating).toFixed(1)
                      : "N/A"}
                  </td>
                  {user.role === "normal" && (
                    <td className="px-4 py-3">
                      <RatingForm
                        storeId={store.id}
                        user={user}
                        onRatingSubmitted={fetchStores}
                      />
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={user.role === "normal" ? 4 : 3}
                  className="px-4 py-6 text-center text-slate-500"
                >
                  No stores found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StoreList;
