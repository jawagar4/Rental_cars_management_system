import axios from "axios";

export default function BookingModal({
  car,
  days,
  confirmed,
  onClose,
  onConfirm,
}) {
  const FUEL_ICON = {
    Petrol: <i className="bi bi-fuel-pump-fill"></i>,
    Diesel: <i className="bi bi-fuel-pump-diesel"></i>,
    Electric: <i className="bi bi-ev-front-fill"></i>,
  };

  const handleConfirmBooking = async () => {
    try {
      await axios.post("http://localhost:5000/api/bookings", {
        username: "Jawagar",
        carName: car.name,
        carImage: car.image,
        duration: days,
        amount: car.price * days,
        paymentMethod: "Cash",
      });

      onConfirm();
    } catch (error) {
      console.error(error);
      alert("Booking failed");
    }
  };

  const total = (car.price * days).toLocaleString();

  // Success Screen
  if (confirmed) {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div
          className="modal-box position-relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="modal-close-btn"
            onClick={onClose}
          >
            ×
          </button>

          <div className="confirm-success">
            <div className="check-circle">✓</div>

            <h4>Booking Confirmed!</h4>

            <p>
              {car.name} is reserved for {days} day
              {days > 1 ? "s" : ""}.
              <br />
              Check your email for details.
            </p>

            <button
              className="btn-confirm w-100"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Booking Form
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-img-wrap">
          <img
            src={car.image}
            alt={car.name}
            className="modal-img"
          />

          <button
            className="modal-close"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <h4 className="modal-car-name">
            {car.name}
          </h4>

          <p className="modal-car-sub">
            {car.category} · {FUEL_ICON[car.fuel]}{" "}
            {car.fuel} · {car.transmission}
          </p>

          <div className="spec-grid">
            <div className="spec-tile">
              <div className="spec-tile-label">
                Seats
              </div>
              <div className="spec-tile-value">
                {car.seats} Passengers
              </div>
            </div>

            <div className="spec-tile">
              <div className="spec-tile-label">
                Mileage
              </div>
              <div className="spec-tile-value">
                {car.kms}
              </div>
            </div>

            <div className="spec-tile">
              <div className="spec-tile-label">
                Price / Day
              </div>
              <div className="spec-tile-value">
                ₹{car.price.toLocaleString()}
              </div>
            </div>

            <div className="spec-tile">
              <div className="spec-tile-label">
                Duration
              </div>
              <div className="spec-tile-value">
                {days} Day{days > 1 ? "s" : ""}
              </div>
            </div>
          </div>

          <div className="total-row">
            <span className="total-label">
              Estimated Total
            </span>

            <span className="total-value">
              ₹{total}
            </span>
          </div>

          <div className="modal-actions">
            <button
              className="btn-cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="btn-confirm"
              onClick={handleConfirmBooking}
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}