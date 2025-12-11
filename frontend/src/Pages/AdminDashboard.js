import React, { useEffect, useState } from "react";
import "../Styles/admin.css";
import { getCourts } from "../Services/courtService";
import { getCoaches } from "../Services/coachService";
import { getEquipment } from "../Services/equipmentService";
import { getBookings } from "../Services/bookingService";

const AdminDashboard = () => {
  const [courts, setCourts] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [equipment, setEquipment] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Load all admin data
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const courtRes = await getCourts();
      const coachRes = await getCoaches();
      const equipRes = await getEquipment();
      const bookingRes = await getBookings();

      setCourts(courtRes.data);
      setCoaches(coachRes.data);
      setEquipment(equipRes.data);
      setBookings(bookingRes.data);
    } catch (err) {
      console.error("Admin load error:", err);
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* Courts Section */}
      <section className="admin-section">
        <h2>Courts</h2>
        <ul>
          {courts.map((c) => (
            <li key={c.id}>{c.name} — {c.type}</li>
          ))}
        </ul>
      </section>

      {/* Coaches Section */}
      <section className="admin-section">
        <h2>Coaches</h2>
        <ul>
          {coaches.map((co) => (
            <li key={co.id}>{co.name} — {co.experience} yrs</li>
          ))}
        </ul>
      </section>

      {/* Equipment Section */}
      <section className="admin-section">
        <h2>Equipment</h2>
        <ul>
          {equipment.map((e) => (
            <li key={e.id}>{e.name} — Stock: {e.stock}</li>
          ))}
        </ul>
      </section>

      {/* Bookings Section */}
      <section className="admin-section">
        <h2>Bookings</h2>
        <ul>
          {bookings.map((b) => (
            <li key={b.id}>
              {b.courtName} — {b.userName} — {b.date} — {b.time}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AdminDashboard;
