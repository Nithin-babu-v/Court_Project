import React, { useState } from "react";
import "../Styles/booking.css";

function BookingPage() {
  // -------------------------
  // STATES
  // -------------------------
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedCourt, setSelectedCourt] = useState("");
  const [selectedCoach, setSelectedCoach] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState({});

  // -------------------------
  // STATIC DATA
  // -------------------------
  const timeSlots = [
    "06:00 - 07:00",
    "07:00 - 08:00",
    "08:00 - 09:00",
    "09:00 - 10:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
    "20:00 - 21:00",
  ];

  const courts = [
    { id: 1, name: "Indoor Court 1" },
    { id: 2, name: "Indoor Court 2" },
    { id: 3, name: "Outdoor Court 1" },
    { id: 4, name: "Outdoor Court 2" },
  ];

  const equipmentData = [
    { id: 1, name: "Racket" },
    { id: 2, name: "Shuttlecock" },
    { id: 3, name: "Badminton Shoes" },
  ];

  const coaches = [
    { id: 1, name: "Coach Ramesh" },
    { id: 2, name: "Coach Suresh" },
    { id: 3, name: "Coach Priya" },
  ];

  // -------------------------
  // EQUIPMENT HANDLERS
  // -------------------------
  const handleEquipmentCheck = (id, checked) => {
    setSelectedEquipment((prev) => ({
      ...prev,
      [id]: { ...prev[id], checked, qty: 1 },
    }));
  };

  const handleEquipmentQty = (id, qty) => {
    setSelectedEquipment((prev) => ({
      ...prev,
      [id]: { ...prev[id], qty },
    }));
  };

  // -------------------------
  // PRICE CALCULATION (Frontend Only)
  // -------------------------
  const getCourtPrice = () => {
    if (!selectedCourt) return 0;
    return selectedCourt.includes("Indoor") ? 300 : 200;
  };

  const getEquipmentPrice = () => {
    let total = 0;
    equipmentData.forEach((item) => {
      const eq = selectedEquipment[item.id];
      if (eq?.checked) total += eq.qty * 30;
    });
    return total;
  };

  const getCoachPrice = () => {
    return selectedCoach ? 200 : 0;
  };

  const totalPrice =
    getCourtPrice() + getEquipmentPrice() + getCoachPrice();

  // -------------------------
  // CONFIRM BOOKING (Frontend Only)
  // -------------------------
  const handleConfirm = () => {
    if (!selectedDate || !selectedSlot || !selectedCourt) {
      alert("Please select date, time slot, and court!");
      return;
    }

    const booking = {
      date: selectedDate,
      slot: selectedSlot,
      court: selectedCourt,
      coach: selectedCoach,
      equipment: selectedEquipment,
      price: totalPrice,
    };

    let stored = JSON.parse(localStorage.getItem("bookings") || "[]");
    stored.push(booking);
    localStorage.setItem("bookings", JSON.stringify(stored));

    alert("Booking Successful!");
  };

  // -------------------------
  // JSX UI
  // -------------------------
  return (
    <div className="page-container">
      <div className="booking-card">

        <h1 className="booking-title">Court Booking</h1>
        <p className="booking-subtext">
          Select the date, time slot, court, and equipment.
        </p>

        {/* DATE PICKER */}
        <div className="form-section">
          <label className="label">Select Date:</label>
          <input
            type="date"
            className="input-field"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        {/* TIME SLOTS */}
        <div className="form-section">
          <label className="label">Select Time Slot:</label>
          <div className="slot-grid">
            {timeSlots.map((slot, index) => (
              <div
                key={index}
                className={`slot-box ${
                  selectedSlot === slot ? "selected-slot" : ""
                }`}
                onClick={() => setSelectedSlot(slot)}
              >
                {slot}
              </div>
            ))}
          </div>
        </div>

        {/* COURT SELECT */}
        <div className="form-section">
          <label className="label">Select Court:</label>
          <select
            className="input-field"
            value={selectedCourt}
            onChange={(e) => setSelectedCourt(e.target.value)}
          >
            <option value="">-- Choose Court --</option>
            {courts.map((court) => (
              <option key={court.id} value={court.name}>
                {court.name}
              </option>
            ))}
          </select>
        </div>

        {/* EQUIPMENT */}
        <div className="form-section">
          <label className="label">Select Equipment:</label>

          <div className="equipment-list">
            {equipmentData.map((item) => (
              <div key={item.id} className="equipment-row">
                <input
                  type="checkbox"
                  checked={selectedEquipment[item.id]?.checked || false}
                  onChange={(e) =>
                    handleEquipmentCheck(item.id, e.target.checked)
                  }
                />

                <span className="equipment-name">{item.name}</span>

                <input
                  type="number"
                  min="1"
                  max="5"
                  className="qty-input"
                  value={selectedEquipment[item.id]?.qty || 1}
                  disabled={!selectedEquipment[item.id]?.checked}
                  onChange={(e) =>
                    handleEquipmentQty(item.id, e.target.value)
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* COACH DROPDOWN */}
        <div className="form-section">
          <label className="label">Select Coach (Optional):</label>
          <select
            className="input-field"
            value={selectedCoach}
            onChange={(e) => setSelectedCoach(e.target.value)}
          >
            <option value="">-- No Coach --</option>
            {coaches.map((coach) => (
              <option key={coach.id} value={coach.name}>
                {coach.name}
              </option>
            ))}
          </select>
        </div>

        {/* PRICE SUMMARY */}
        <div className="price-box">
          <h3 className="price-title">Price Summary</h3>

          <div className="price-row">
            <span>Court Price:</span>
            <span>₹{getCourtPrice()}</span>
          </div>

          <div className="price-row">
            <span>Equipment:</span>
            <span>₹{getEquipmentPrice()}</span>
          </div>

          <div className="price-row">
            <span>Coach Fee:</span>
            <span>₹{getCoachPrice()}</span>
          </div>

          <hr className="divider" />

          <div className="price-row total">
            <span>Total:</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>

        {/* CONFIRM BUTTON */}
        <button className="submit-btn" onClick={handleConfirm}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default BookingPage;
