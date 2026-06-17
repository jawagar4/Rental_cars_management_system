import { useEffect, useState } from "react";
import axios from "axios";
import BookingCard from "../components/BookingCard";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import Loading from "../Loading/Loading"

function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/bookings"
      );

      setBookings(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

 const removeBooking = (id) => {
  setBookings((prev) =>
    prev.filter((booking) => booking._id !== id)
  );
};

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container text-center mt-5">
        <Loading />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-4 mt-5">
        {bookings.length === 0 ? (
          <div className="text-center py-5">
            <img
              src={assets.bookingbg}
              alt="No Bookings"
              style={{
                width: "120px",
                opacity: 0.7,
              }}
            />

            <h5 className="mt-3">
              No Bookings Found
            </h5>

            <p className="text-muted">
              You don't have any bookings yet.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {bookings.map((booking) => (
              <div
                className="col-12 col-md-6"
                key={booking._id}
              >
                <BookingCard
                  {...booking}
                  onRemove={removeBooking}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default BookingList;