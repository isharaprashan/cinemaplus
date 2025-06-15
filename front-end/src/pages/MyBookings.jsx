import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MyBookings.css";
import Footer from '../components/Footer';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) return;

    fetchBookings();
  }, [userId]);

  const fetchBookings = () => {
    axios
      .get(`http://localhost:5000/api/bookings/user/${userId}`)
      .then((res) => {
        setBookings(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch bookings:", err);
      });
  };

  const handleCancel = async (orderId) => {
    try {
      await axios.post("http://localhost:5000/api/bookings/cancel", {
        orderId,
      });
      alert("Cancellation request sent to admin.");
      fetchBookings(); // Refresh list
    } catch (error) {
      console.error("Cancel failed", error);
      alert("Failed to cancel the booking.");
    }
  };

  if (!userId) {
    return <p className="info-msg">Please log in to view your bookings.</p>;
  }

  return (
    <div className="my-bookings-page">
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p className="info-msg">You have no bookings yet.</p>
      ) : (
        <div className="booking-table-container">
          <table className="booking-table">
            <thead>
              <tr>
                <th>Movie</th>
                <th>Date</th>
                <th>Time</th>
                <th>Seats</th>
                <th>Normal</th>
                <th>VIP</th>
                <th>Box</th>
                <th>Total (Rs.)</th>
                <th>Status</th>
                <th>Order ID</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.movie_name}</td>
                  <td>{new Date(b.booking_date).toLocaleDateString()}</td>
                  <td>{b.booking_time}</td>
                  <td>{b.seats}</td>
                  <td>{b.ticket_normal}</td>
                  <td>{b.ticket_vip}</td>
                  <td>{b.ticket_box}</td>
                  <td>{parseFloat(b.total_price).toFixed(2)}</td>
                  <td>{b.payment_status}</td>
                  <td>{b.order_id}</td>
                  <td>
                    <button
                      className="cancel-btn"
                      onClick={() => handleCancel(b.order_id)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Footer/>
    </div>
  );
};

export default MyBookings;
