import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

function ManageEvents() {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {

    try {

      const res = await api.get("/events/admin");

      setEvents(res.data);

    } catch (error) {

      console.log("Admin endpoint not found, fallback to /events");

      try {

        const res = await api.get("/events");

        setEvents(res.data);

      } catch (err) {

        console.log("Failed to fetch events");

      }

    }

    setLoading(false);

  };

  const deleteEvent = async (id) => {

    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {

      await api.delete(`/events/${id}`);

      setEvents(events.filter(e => e.id !== id));

    } catch (error) {

      alert("Failed to delete event");

    }

  };

  const updateEvent = async () => {

    try {

      await api.put(`/events/${editingEvent.id}`, editingEvent);

      setEditingEvent(null);

      fetchEvents();

    } catch (error) {

      alert("Failed to update event");

    }

  };

  const getStatusColor = (status) => {

    if (status === "APPROVED") return "bg-green-100 text-green-700";
    if (status === "PENDING") return "bg-yellow-100 text-yellow-700";
    if (status === "REJECTED") return "bg-red-100 text-red-700";

    return "bg-gray-100 text-gray-700";

  };

  return (
    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-6">
        Manage Events
      </h1>

      {loading ? (

        <p className="text-gray-500">Loading events...</p>

      ) : events.length === 0 ? (

        <div className="bg-white p-6 rounded shadow text-center">
          <p className="text-gray-500">No events created yet.</p>
        </div>

      ) : (

        <div className="bg-white rounded shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="p-4 text-left">Image</th>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Location</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>

              </tr>

            </thead>

            <tbody>

              {events.map((event) => (

                <tr key={event.id} className="border-t hover:bg-gray-50">

                  <td className="p-4">

                    <img
                      src={
                        event.image_url ||
                        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
                      }
                      className="h-12 w-20 object-cover rounded"
                    />

                  </td>

                  <td className="p-4 font-medium">
                    {event.title}
                  </td>

                  <td className="p-4">
                    {event.location}
                  </td>

                  <td className="p-4">
                    ₹{event.price}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded text-sm ${getStatusColor(event.status)}`}
                    >
                      {event.status}
                    </span>

                  </td>

                  <td className="p-4 flex gap-2">

                    <button
                      onClick={() => setEditingEvent(event)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteEvent(event.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* EDIT MODAL */}

      {editingEvent && (

        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">

          <div className="bg-white p-6 rounded w-96">

            <h2 className="text-xl font-semibold mb-4">
              Edit Event
            </h2>

            <input
              value={editingEvent.title}
              onChange={(e) =>
                setEditingEvent({
                  ...editingEvent,
                  title: e.target.value
                })
              }
              className="border p-2 w-full mb-3"
            />

            <input
              value={editingEvent.location}
              onChange={(e) =>
                setEditingEvent({
                  ...editingEvent,
                  location: e.target.value
                })
              }
              className="border p-2 w-full mb-3"
            />

            <input
              type="number"
              value={editingEvent.price}
              onChange={(e) =>
                setEditingEvent({
                  ...editingEvent,
                  price: e.target.value
                })
              }
              className="border p-2 w-full mb-3"
            />

            <button
              onClick={updateEvent}
              className="bg-gray-900 text-white px-4 py-2 rounded w-full"
            >
              Update Event
            </button>

            <button
              onClick={() => setEditingEvent(null)}
              className="mt-3 text-gray-500 w-full"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </DashboardLayout>
  );

}

export default ManageEvents;