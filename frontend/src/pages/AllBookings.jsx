import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

function AllBookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {

    try {

      const res = await api.get("/bookings/all");

      setBookings(res.data);

    } catch (error) {

      console.log("Failed to fetch bookings");

    }

  };

  return (
    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-6">
        All Bookings
      </h1>

      <div className="bg-white rounded shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-4 text-left">Booking ID</th>
              <th className="p-4 text-left">Event</th>
              <th className="p-4 text-left">User</th>
              <th className="p-4 text-left">Quantity</th>
              <th className="p-4 text-left">Status</th>
            </tr>

          </thead>

          <tbody>

            {bookings.map((b) => (

              <tr key={b.id} className="border-t">

                <td className="p-4">{b.id}</td>
                <td className="p-4">{b.event_id}</td>
                <td className="p-4">{b.user_id}</td>
                <td className="p-4">{b.quantity}</td>
                <td className="p-4">{b.status}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default AllBookings;