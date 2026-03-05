import { useEffect, useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";
import BookingModal from "../components/BookingModal";
import {useNavigate} from "react-router-dom";

function Events() {

  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState(""); 
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {

    try {

        const res = await api.get("/events");

        const approvedEvents = res.data.filter(
        (event) => event.status === "APPROVED"
        );

        setEvents(approvedEvents);
        setFilteredEvents(approvedEvents);

    } catch (error) {
        console.error("Failed to fetch events");
    }

  };

  const applyFilters = () => {

    let filtered = events;

    if (search) {

        filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(search.toLowerCase())
        );

    }

    if (city) {

        filtered = filtered.filter(event =>
        event.location.toLowerCase().includes(city.toLowerCase())
        );

    }

    setFilteredEvents(filtered);

 };

  return (
    <DashboardLayout>
      <div className="flex gap-4 mb-6">

        <input
        className="border p-2 rounded w-1/3"
        placeholder="Search events..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        />

        <input
        className="border p-2 rounded w-1/4"
        placeholder="City"
        value={city}
        onChange={(e)=>setCity(e.target.value)}
        />

        <button
        onClick={applyFilters}
        className="bg-gray-900 text-white px-4 py-2 rounded"
        >
        Search
        </button>

      </div>  

      <h1 className="text-3xl font-bold mb-6">
        Explore Events
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {filteredEvents.map((event) => (

          <div
            key={event.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition"
          >

            <img
              src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678"
              className="h-40 w-full object-cover rounded-t-lg"
            />

            <div className="p-4">

              <h2 className="text-lg font-semibold">
                {event.title}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {event.location}
              </p>

              <p className="text-gray-600 text-sm mt-2">
                {event.description}
              </p>

              <p className="text-gray-900 font-bold mt-3">
                ₹{event.price}
              </p>

              <p className="text-sm text-gray-500">
                Total Seats: {event.capacity || "Not specified"}
              </p>

              <button
                onClick={()=>navigate(`/events/${event.id}`)}
                className="mt-4 w-full bg-gray-900 text-white py-2 rounded"
              >
                View Event
              </button>

            </div>

          </div>

        ))}

      </div>

      {selectedEvent && (
        <BookingModal
          event={selectedEvent}
          closeModal={() => setSelectedEvent(null)}
        />
      )}

    </DashboardLayout>
  );
}

export default Events;