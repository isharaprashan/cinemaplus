import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import md5 from "crypto-js/md5";
import axios from "axios";
import "../styles/BookSummary.css";

const BookSummary = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const merchantId = "1230616";
  const merchantSecret = "MzAyNTY5Mjg3ODIzMjQzNjkxNDYxNTAxNDc4NjM2Mzc3OTU1MTcyNA==";
  const currency = "LKR";

  if (!state) {
    return <p>No booking data found.</p>;
  }

  const {
    movie,
    selectedDate,
    selectedTime,
    quantities,
    selectedSeats,
    userId,
  } = state;

  const totalCost =
    quantities.normal * movie.ticketNormal +
    quantities.vip * movie.ticketVIP +
    quantities.box * movie.ticketBox;

  const orderId = `ORDER_${Date.now()}`;
  const amountFormatted = totalCost.toFixed(2);

  const hashedSecret = md5(merchantSecret).toString().toUpperCase();
  const hash = md5(merchantId + orderId + amountFormatted + currency + hashedSecret)
    .toString()
    .toUpperCase();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.payhere.lk/lib/payhere.js";
    script.async = true;
    script.onload = () => {
      console.log("PayHere SDK loaded");
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const saveBookingToDatabase = async () => {
    const bookingData = {
      email: localStorage.getItem("userEmail"),
      movieId: movie.id,
      movieName: movie.movieName,
      date: selectedDate,
      time: selectedTime,
      seatNumbers: selectedSeats.join(","),
      quantityNormal: quantities.normal,
      quantityVIP: quantities.vip,
      quantityBox: quantities.box,
      totalPrice: totalCost,
      paymentStatus: "Paid",
      orderId: orderId,
    };

    try {
      await axios.post("http://localhost:5000/save-booking", bookingData);
      alert("Booking saved successfully!");
      navigate("/my-bookings");
    } catch (error) {
      console.error("Failed to save booking:", error);
      alert("Booking failed to save. Please contact support.");
    }
  };

  const handlePayNow = () => {
    window.payhere.onCompleted = function () {
      alert("Payment completed successfully!");
      saveBookingToDatabase(); // Save to DB after payment
    };

    window.payhere.onDismissed = function () {
      alert("Payment dismissed.");
    };

    window.payhere.onError = function (error) {
      alert("Payment error: " + error);
    };

    const payment = {
      sandbox: true,
      merchant_id: merchantId,
      return_url: undefined,
      cancel_url: undefined,
      notify_url: "http://localhost:3001/payhere-notify", // Optional
      order_id: orderId,
      items: `${movie.movieName} Tickets`,
      amount: amountFormatted,
      currency: currency,
      hash: hash,
      first_name: "Customer",
      last_name: "User",
      email: "customer@example.com",
      phone: "0771234567",
      address: "123, Galle Road",
      city: "Colombo",
      country: "Sri Lanka",
    };

    window.payhere.startPayment(payment);
  };

  return (
    <div className="summary-page">
      <h1>Booking Summary</h1>
      <div className="summary-card">
        <p><strong>Movie:</strong> {movie.movieName}</p>
        <p><strong>Date:</strong> {new Date(selectedDate).toDateString()}</p>
        <p><strong>Time:</strong> {selectedTime}</p>
        <p><strong>Normal Tickets:</strong> {quantities.normal}</p>
        <p><strong>VIP Tickets:</strong> {quantities.vip}</p>
        <p><strong>Box Tickets:</strong> {quantities.box}</p>
        <p><strong>Selected Seats:</strong> {selectedSeats.join(", ")}</p>
        <p><strong>Total Price:</strong> Rs.{totalCost.toFixed(2)}</p>
      </div>

      <button className="paynow-btn" onClick={handlePayNow}>Pay Now</button>
    </div>
  );
};

export default BookSummary;
