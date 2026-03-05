import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function Analytics() {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {

    try {

      const res = await api.get("/analytics/platform");

      setData(res.data);

    } catch (error) {

      console.log("Analytics fetch failed", error);

    }

  };

  if (!data) {

    return (
      <DashboardLayout>
        <p className="text-gray-500">Loading analytics...</p>
      </DashboardLayout>
    );

  }

  // Chart data derived from backend response
  const chartData = [
    { name: "Users", value: data.total_users },
    { name: "Events", value: data.total_events },
    { name: "Bookings", value: data.total_bookings },
    { name: "Revenue", value: data.total_revenue }
  ];

  return (

<DashboardLayout>

<h1 className="text-3xl font-semibold mb-8">
Platform Analytics
</h1>

{/* Stat Cards */}

<div className="grid md:grid-cols-4 gap-6 mb-10">

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Total Users</p>
<h2 className="text-3xl font-bold text-gray-900">
{data.total_users}
</h2>
</div>

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Total Events</p>
<h2 className="text-3xl font-bold text-gray-900">
{data.total_events}
</h2>
</div>

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Total Bookings</p>
<h2 className="text-3xl font-bold text-gray-900">
{data.total_bookings}
</h2>
</div>

<div className="bg-white border rounded-xl p-6 shadow-sm">
<p className="text-gray-500 text-sm">Total Revenue</p>
<h2 className="text-3xl font-bold text-gray-900">
₹{data.total_revenue}
</h2>
</div>

</div>


{/* Chart Section */}

<div className="bg-white border rounded-xl shadow-sm p-6 mb-10">

<h2 className="text-lg font-semibold mb-4">
Platform Statistics
</h2>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={chartData}>

<CartesianGrid strokeDasharray="3 3" />

<XAxis dataKey="name" />

<YAxis />

<Tooltip />

<Bar dataKey="value" fill="#6366f1" />

</BarChart>

</ResponsiveContainer>

</div>


{/* Insights Section */}

<div className="bg-white border rounded-xl shadow-sm p-6">

<h2 className="text-lg font-semibold mb-4">
Platform Insights
</h2>

<ul className="text-gray-600 space-y-2 text-sm">

<li>• {data.total_users} users registered on the platform.</li>

<li>• {data.total_events} events have been created.</li>

<li>• {data.total_bookings} bookings completed.</li>

<li>• Platform revenue generated: ₹{data.total_revenue}</li>

</ul>

</div>

</DashboardLayout>

  );

}

export default Analytics;