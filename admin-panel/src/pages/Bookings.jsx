import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../styles/Bookings.css";
import Sidebar from "../components/Sidebar";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const reportRef = useRef(); // For printing

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/bookings/all");
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings", err);
      }
    };

    fetchBookings();
  }, []);

  // Filter bookings based on search term (Order ID)
  const filteredBookings = bookings.filter(booking =>
    booking.order_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = filteredBookings.reduce(
    (acc, b) => acc + parseFloat(b.total_price || 0),
    0
  );

  const handleDelete = async (orderId) => {
    if (window.confirm(`Are you sure you want to delete Order ID: ${orderId}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/${orderId}`);
        alert(`Order ${orderId} deleted successfully`);
        // Refresh the list
        const updated = bookings.filter((b) => b.order_id !== orderId);
        setBookings(updated);
      } catch (err) {
        console.error("Error deleting booking", err);
        alert("Failed to delete booking");
      }
    }
  };

  const handlePrint = () => {
    const printContents = reportRef.current.innerHTML;
    const win = window.open("", "", "height=800,width=1000");
    win.document.write(`
      <html>
        <head>
          <title>Booking Report - CinemaPlus</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ccc; padding: 8px; text-align: center; font-size: 14px; }
            th { background-color: #333; color: #fff; }
            .total-revenue { text-align: right; margin-top: 20px; font-size: 16px; font-weight: bold; }
          </style>
        </head>
        <body>
          ${printContents}
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    win.print();
    win.close();
  };

  return (
    <div className="admin-bookings">
      <h2>All Bookings</h2>

      {/* 🔍 Search Bar and Report Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by Order ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <i className="fas fa-search search-icon"></i>
        </div>
        <button className="print-btn" onClick={handlePrint}>
          Generate Report
        </button>
      </div>

      {/* 📋 Report Table */}
      <div ref={reportRef}>
        <table className="bookings-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Movie</th>
              <th>Date</th>
              <th>Time</th>
              <th>Seats</th>
              <th>Normal</th>
              <th>VIP</th>
              <th>Box</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Order ID</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((b, idx) => (
              <tr key={b.id}>
                <td>{idx + 1}</td>
                <td>{b.movie_name}</td>
                <td>{b.booking_date}</td>
                <td>{b.booking_time}</td>
                <td>{b.seats}</td>
                <td>{b.ticket_normal}</td>
                <td>{b.ticket_vip}</td>
                <td>{b.ticket_box}</td>
                <td>Rs.{b.total_price}</td>
                <td>{b.payment_status}</td>
                <td>{b.order_id}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(b.order_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 💰 Total Revenue Summary */}
        <div className="total-revenue">
          Total Revenue: Rs.{totalRevenue.toFixed(2)}
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Bookings;