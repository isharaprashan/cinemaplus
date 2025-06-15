import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Messages.css";
import Sidebar from "../components/Sidebar";

const Messages = () => {
  const [cancellations, setCancellations] = useState([]);

  useEffect(() => {
    fetchCancellations();
  }, []);

  const fetchCancellations = () => {
    axios
      .get("http://localhost:5000/api/bookings/cancellations")
      .then((res) => setCancellations(res.data))
      .catch((err) => {
        console.error("Failed to fetch cancellations", err);
      });
  };

  const handleAction = (orderId, action) => {
    axios
      .post(`http://localhost:5000/api/bookings/cancellation-action`, {
        orderId,
        action,
      })
      .then(() => {
        alert(`Cancellation ${action}ed for Order ID: ${orderId}`);
        fetchCancellations(); // refresh list
      })
      .catch((err) => {
        console.error(`Failed to ${action} cancellation`, err);
      });
  };

  const handleDelete = (orderId) => {
    if (window.confirm(`Delete cancellation request for Order ID: ${orderId}?`)) {
      axios
        .delete(`http://localhost:5000/api/bookings/cancellation/${orderId}`)
        .then(() => {
          alert(`Cancellation request deleted for Order ID: ${orderId}`);
          fetchCancellations(); // refresh list
        })
        .catch((err) => {
          console.error("Failed to delete cancellation", err);
        });
    }
  };

  return (
    <div className="admin-messages">
      <h2>Cancellation Requests</h2>
      {cancellations.length === 0 ? (
        <p>No cancellation requests yet.</p>
      ) : (
        <table className="messages-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>Movie</th>
              <th>Requested At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cancellations.map((c, idx) => (
              <tr key={c.id}>
                <td>{idx + 1}</td>
                <td>{c.order_id}</td>
                <td>{c.movie_name}</td>
                <td>{new Date(c.requested_at).toLocaleString()}</td>
                <td>
                  <button
                    className="accept-btn"
                    onClick={() => handleAction(c.order_id, "accept")}
                  >
                    Accept
                  </button>
                  <button
                    className="reject-btn"
                    onClick={() => handleAction(c.order_id, "reject")}
                  >
                    Reject
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(c.order_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Sidebar />
    </div>
  );
};

export default Messages;
