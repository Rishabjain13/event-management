import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {

    try {

      const res = await api.get("/users");

      setUsers(res.data);

    } catch (error) {

      console.log("Failed to fetch users");

    }

  };

  const suspendUser = async (id) => {

    try {

      await api.put(`/users/suspend/${id}`);

      fetchUsers();

    } catch (error) {

      alert("Failed to suspend user");

    }

  };

  return (
    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-6">
        Manage Users
      </h1>

      <div className="bg-white rounded shadow">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Action</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id} className="border-t">

                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.role}</td>

                <td className="p-4">

                  <button
                    onClick={() => suspendUser(user.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Suspend
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default Users;