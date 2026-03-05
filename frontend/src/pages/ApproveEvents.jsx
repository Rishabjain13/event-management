import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

function ApproveEvents() {

  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {

    try {

      const res = await api.get("/events/pending");

      const pendingEvents = res.data.filter(
        (event) => event.status === "PENDING"
      );

      setEvents(pendingEvents);

    } catch (error) {
      console.log("Failed to load events");
    }

  };

  const approveEvent = async (id) => {

    try {

      await api.put(`/events/${id}/approve`);

      fetchEvents();

    } catch (error) {
      alert("Approve failed");
    }

  };

  const rejectEvent = async (id) => {

    try {

      await api.put(`/events/${id}/reject`);

      fetchEvents();

    } catch (error) {
      alert("Reject failed");
    }

  };

  return (
    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-6">Pending Events</h1>

      {events.map((event) => (

        <div key={event.id} className="bg-white p-5 shadow rounded mb-4">

          <h2 className="font-semibold">{event.title}</h2>

          <p>{event.location}</p>

          <div className="mt-3 flex gap-3">

            <button
              onClick={() => approveEvent(event.id)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Approve
            </button>

            <button
              onClick={() => rejectEvent(event.id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Reject
            </button>

          </div>

        </div>

      ))}

    </DashboardLayout>
  );
}

export default ApproveEvents;