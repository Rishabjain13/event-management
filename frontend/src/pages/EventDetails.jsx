import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";
import BookingModal from "../components/BookingModal";

function EventDetails() {

  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {

    try {

      const res = await api.get("/events");

      const foundEvent = res.data.find(
        (e) => String(e.id) === String(id)
      );

      setEvent(foundEvent);

    } catch (error) {

      console.log("Failed to fetch event");

    } finally {

      setLoading(false);

    }

  };

  if (loading) {
    return (
      <DashboardLayout>
        <p className="p-6 text-gray-500">Loading event...</p>
      </DashboardLayout>
    );
  }

  if (!event) {
    return (
      <DashboardLayout>
        <p className="p-6 text-red-500">Event not found</p>
      </DashboardLayout>
    );
  }

  return (

    <DashboardLayout>

      <div className="max-w-6xl mx-auto">

        {/* Event Banner */}

        <img
          src={
            event.image_url ||
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
          }
          className="w-full h-72 object-cover rounded-xl mb-8"
        />

        <div className="grid md:grid-cols-3 gap-8">

          {/* LEFT SECTION */}

          <div className="md:col-span-2 flex flex-col">

            <h1 className="text-3xl font-bold mb-4">
              {event.title}
            </h1>

            <p className="text-gray-600 mb-6">
              {event.description}
            </p>

            <div className="grid grid-cols-2 gap-6">

              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <p className="text-gray-500 text-sm">Location</p>
                <p className="font-semibold">
                  {event.location}
                </p>
              </div>

              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <p className="text-gray-500 text-sm">Total Seats</p>
                <p className="font-semibold">
                  {event.capacity}
                </p>
              </div>

              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <p className="text-gray-500 text-sm">Ticket Price</p>
                <p className="font-semibold">
                  ₹{event.price}
                </p>
              </div>

              <div className="bg-white border rounded-lg p-4 shadow-sm">
                <p className="text-gray-500 text-sm">Event ID</p>
                <p className="font-semibold">
                  #{event.id}
                </p>
              </div>

            </div>

          </div>

          {/* BOOKING CARD */}

          <div className="flex items-start">

            <div className="bg-white border rounded-xl shadow-sm p-6 sticky top-24 mt-24 w-full">

              <h2 className="text-xl font-semibold mb-4">
                Book Tickets
              </h2>

              <p className="text-gray-500 text-sm mb-1">
                Ticket Price
              </p>

              <p className="text-2xl font-bold text-gray-900 mb-6">
                ₹{event.price}
              </p>

              <button
                onClick={() => setOpen(true)}
                className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-700 transition"
              >
                Book Ticket
              </button>

            </div>

          </div>

        </div>

      </div>

      {open && (
        <BookingModal
          event={event}
          closeModal={() => setOpen(false)}
        />
      )}

    </DashboardLayout>

  );

}

export default EventDetails;