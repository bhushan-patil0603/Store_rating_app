import { useState, useEffect, useContext } from "react";
import { api } from "../lib/api";
import { AuthContext } from "../context/AuthContext";

function UserList() {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState({ name: "", email: "", address: "", role: "" });
  const [sort, setSort] = useState({ field: "name", order: "asc" });

  useEffect(() => {
    fetchUsers();
  }, [search, sort]);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/api/users", {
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
      console.error("Error fetching users:", error);
    }
  };

  const handleSort = (field) => {
    setSort({
      field,
      order: sort.field === field && sort.order === "asc" ? "desc" : "asc",
    });
  };

  return (
    <div className="container mx-auto mt-8">
      {/* Search Filters */}
      <div className="mb-4 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search by name"
          value={search.name}
          onChange={(e) => setSearch({ ...search, name: e.target.value })}
          className="p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="text"
          placeholder="Search by email"
          value={search.email}
          onChange={(e) => setSearch({ ...search, email: e.target.value })}
          className="p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="text"
          placeholder="Search by address"
          value={search.address}
          onChange={(e) => setSearch({ ...search, address: e.target.value })}
          className="p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          value={search.role}
          onChange={(e) => setSearch({ ...search, role: e.target.value })}
          className="p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="normal">Normal</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>

      {/* User Table */}
      <div className="overflow-x-auto rounded-lg shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white">
              {["name", "email", "address", "role"].map((field) => (
                <th
                  key={field}
                  onClick={() => handleSort(field)}
                  className="p-3 cursor-pointer text-left hover:bg-indigo-500 transition-colors"
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                  {sort.field === field && (
                    <span className="ml-1 text-xs">{sort.order === "asc" ? "▲" : "▼"}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-b hover:bg-indigo-50 transition-colors"
              >
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.address}</td>
                <td className="p-3 capitalize">{u.role.replace("_", " ")}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserList;
