import { useState } from "react";
import api from "../api/axios";

function BookingModal({ event, closeModal }) {

  const [quantity, setQuantity] = useState(1);
  const [booking, setBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");

  const createBooking = async () => {

    try {

      const res = await api.post("/bookings", {
        event_id: event.id,
        quantity: Number(quantity)
      });

      setBooking(res.data);

    } catch (error) {
      alert("Booking failed");
    }

  };

  const makePayment = async () => {

    try {

      await api.post("/payments", {
        booking_id: booking.id,
        payment_method: paymentMethod
      });

      alert("Payment successful!");
      closeModal();

    } catch (error) {
      alert("Payment failed");
    }

  };

  return (

    <div className="fixed left-64 right-0 top-0 bottom-0 flex items-center justify-center bg-black/20">

      <div className="bg-white rounded-xl shadow-lg p-6 w-96 border">

        <h2 className="text-xl font-bold mb-4">
          {event.title}
        </h2>

        {!booking && (

          <>
            <label className="text-sm text-gray-600">
              Number of Tickets
            </label>

            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="border w-full p-2 rounded mt-1 mb-4"
            />

            <button
              onClick={createBooking}
              className="bg-gray-900 text-white py-2 w-full rounded hover:bg-gray-700"
            >
              Create Booking
            </button>
          </>

        )}

        {booking && (

          <>
            <p className="text-yellow-600 mb-3">
              Payment Pending
            </p>

            <select
              className="border p-2 w-full mb-3"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >

              <option value="">Select Payment Method</option>
              <option value="CARD">Card</option>
              <option value="UPI">UPI</option>
              <option value="NET_BANKING">Net Banking</option>

            </select>

            <button
              onClick={makePayment}
              className="bg-gray-900 text-white py-2 w-full rounded hover:bg-gray-700"
              disabled={!paymentMethod}
            >
              Pay Now
            </button>

          </>

        )}

        <button
          onClick={closeModal}
          className="mt-4 text-gray-500 w-full"
        >
          Cancel
        </button>

      </div>

    </div>

  );
}

export default BookingModal;