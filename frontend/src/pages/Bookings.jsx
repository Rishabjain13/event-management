import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

function Bookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings/my");
      setBookings(res.data);
    } catch (error) {
      console.error("Failed to fetch bookings");
    }
  };

  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        My Bookings
      </h1>

      <div className="bg-white shadow rounded-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-4 text-left">Booking ID</th>
              <th className="p-4 text-left">Event ID</th>
              <th className="p-4 text-left">Tickets</th>
              <th className="p-4 text-left">Status</th>
            </tr>

          </thead>

          <tbody>

            {bookings.map((b) => (

              <tr key={b.id} className="border-t hover:bg-gray-50">

                <td className="p-4">{b.id}</td>
                <td className="p-4">{b.event_id}</td>
                <td className="p-4">{b.quantity}</td>

                <td className="p-4">

                  {b.status === "PAYMENT_PENDING" && (
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-sm">
                      Payment Pending
                    </span>
                  )}

                  {b.status === "CONFIRMED" && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm">
                      Confirmed
                    </span>
                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default Bookings;