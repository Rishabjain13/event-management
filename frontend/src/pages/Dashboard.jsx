import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {

  const { role } = useContext(AuthContext);

  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {

    try {

      if (role === "OWNER") {

        const res = await api.get("/analytics/platform");
        setStats(res.data);

      }

      else if (role === "SUPER_ADMIN") {

        const res = await api.get("/events");
        setEvents(res.data);

      }

      else if (role === "ADMIN") {

        const res = await api.get("/events/admin");
        setEvents(res.data);

      }

      else {

        const res = await api.get("/bookings/my");
        setBookings(res.data);

      }

    } catch (error) {

      console.log("Dashboard error", error);

    }

  };

  return (

<DashboardLayout>

<h1 className="text-3xl font-semibold mb-8">
Dashboard
</h1>

{/* OWNER DASHBOARD */}

{role === "OWNER" && stats && (

<div>

<div className="bg-gray-900 text-white rounded-xl p-6 mb-8">

<h2 className="text-xl font-semibold">
Welcome Owner
</h2>

<p className="opacity-90">
Monitor the overall platform performance and analytics.
</p>

</div>

<div className="grid md:grid-cols-4 gap-6">

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Events</p>
<h2 className="text-2xl font-bold">{stats.total_events}</h2>
</div>

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Bookings</p>
<h2 className="text-2xl font-bold">{stats.total_bookings}</h2>
</div>

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Revenue</p>
<h2 className="text-2xl font-bold">₹{stats.total_revenue}</h2>
</div>

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Users</p>
<h2 className="text-2xl font-bold">{stats.total_users}</h2>
</div>

</div>

</div>

)}

{/* SUPER ADMIN */}

{role === "SUPER_ADMIN" && (

<div className="bg-white border rounded-xl p-6 shadow-sm">

<p className="text-gray-500 text-sm">
Total Events on Platform
</p>

<h2 className="text-3xl font-bold">
{events.length}
</h2>

</div>

)}

{/* ADMIN */}

{role === "ADMIN" && (

<div className="bg-white border rounded-xl p-6 shadow-sm">

<p className="text-gray-500 text-sm">
Events Created By You
</p>

<h2 className="text-3xl font-bold">
{events.length}
</h2>

</div>

)}

{role === "USER" && (

<div>

<div className="bg-white border rounded-xl p-6 shadow-sm mb-8">

<p className="text-gray-500 text-sm">
Total Bookings
</p>

<h2 className="text-3xl font-bold">
{bookings.length}
</h2>

</div>


<div className="bg-white border rounded-xl shadow-sm p-6">

<h2 className="text-lg font-semibold mb-4">
Recent Bookings
</h2>

<table className="w-full text-sm">

<thead className="text-left border-b">

<tr>
<th className="py-2">Booking ID</th>
<th className="py-2">Event</th>
<th className="py-2">Tickets</th>
<th className="py-2">Status</th>
</tr>

</thead>

<tbody>

{bookings.slice(0,5).map((b)=>(

<tr key={b.id} className="border-b">

<td className="py-2">{b.id}</td>

<td className="py-2">{b.event_id}</td>

<td className="py-2">{b.quantity}</td>

<td className="py-2">
<span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
{b.status}
</span>
</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

)}

</DashboardLayout>

  );

}

export default Dashboard;