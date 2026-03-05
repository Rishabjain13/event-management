import { useState } from "react";
import api from "../api/axios";
import DashboardLayout from "../layouts/DashboardLayout";

function CreateEvent() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async () => {

    try {

      const formData = new FormData();

      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("location", location);
      formData.append("event_date", eventDate);
      formData.append("capacity", Number(capacity));
      formData.append("price", Number(price));

      if (image) {
        formData.append("image", image);
      }

      await api.post("/events", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Event created successfully");

      // reset form
      setTitle("");
      setDescription("");
      setCategory("");
      setLocation("");
      setEventDate("");
      setCapacity("");
      setPrice("");
      setImage(null);

    } catch (error) {

      console.log(error);
      alert("Event creation failed");

    }

  };

  return (

    <DashboardLayout>

      <h1 className="text-2xl font-bold mb-6">
        Create Event
      </h1>

      <div className="bg-white p-6 rounded shadow max-w-lg">

        <input
          placeholder="Title"
          className="border p-2 w-full mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="border p-2 w-full mb-3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          placeholder="Category"
          className="border p-2 w-full mb-3"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          placeholder="Location"
          className="border p-2 w-full mb-3"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="datetime-local"
          className="border p-2 w-full mb-3"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Capacity"
          className="border p-2 w-full mb-3"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-2 w-full mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          className="border p-2 w-full mb-4"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button
          onClick={handleSubmit}
          className="bg-gray-900 text-white px-4 py-2 rounded w-full"
        >
          Create Event
        </button>

      </div>

    </DashboardLayout>

  );

}

export default CreateEvent;