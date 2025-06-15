import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../styles/BookNow.css";
import axios from "axios";

const BookNow = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const movie = state?.movie;

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [quantities, setQuantities] = useState({ normal: 0, vip: 0, box: 0 });
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  const releaseDate = new Date(movie.date);
  const totalTickets = quantities.normal + quantities.vip + quantities.box;

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seat)) {
        return prev.filter((s) => s !== seat);
      } else {
        if (prev.length < totalTickets) {
          return [...prev, seat];
        } else {
          alert("You've selected all allowed seats!");
          return prev;
        }
      }
    });
  };

  const handleQuantityChange = (type, value) => {
    if (value >= 0) {
      setQuantities((prev) => ({ ...prev, [type]: value }));
      setSelectedSeats([]); // Reset seats when ticket count changes
    }
  };

  const handleProceed = () => {
    if (!selectedDate || !selectedTime) {
      return alert("Please select both date and time.");
    }

    if (selectedSeats.length !== totalTickets) {
      return alert("Please select the correct number of seats.");
    }

    navigate("/book-summary", {
      state: {
        movie,
        selectedDate,
        selectedTime,
        quantities,
        selectedSeats,
      },
    });
  };

  useEffect(() => {
    const fetchBookedSeats = async () => {
      if (!selectedDate || !selectedTime) return;

      try {
        const formattedDate = selectedDate.toISOString().split("T")[0];

        const res = await axios.get("http://localhost:5000/api/bookings/booked-seats", {
          params: {
            movieId: movie.id, // or movie.movieId based on your backend
            date: formattedDate,
            time: selectedTime,
          },
        });

        setBookedSeats(
  res.data.map((seat) => seat.trim().toUpperCase()) // normalize
);
      } catch (err) {
        console.error("Error fetching booked seats:", err);
      }
    };

    fetchBookedSeats();
  }, [selectedDate, selectedTime]);

  return (
    <div className="book-now-page">
      <h1>Book Tickets for {movie.movieName}</h1>

      <div className="booking-section">
        {/* Date Picker */}
        <div className="booking-item">
          <label>Select Date</label>
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            minDate={releaseDate}
            placeholderText="Choose a date"
            className="date-picker"
          />
        </div>

        {/* Time Picker */}
        <div className="booking-item">
          <label>Select Time</label>
          <select
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            className="time-picker"
          >
            <option value="">Choose a time</option>
            {[movie.showTime1, movie.showTime2].map((time, idx) => (
              <option key={idx} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>

        {/* Ticket Quantity */}
        <div className="booking-item">
          <label>Select Tickets</label>
          <div className="ticket-options">
            <div>
              Normal (Rs.{movie.ticketNormal}):
              <input
                type="number"
                min="0"
                value={quantities.normal}
                onChange={(e) =>
                  handleQuantityChange("normal", parseInt(e.target.value))
                }
              />
            </div>
            <div>
              VIP (Rs.{movie.ticketVIP}):
              <input
                type="number"
                min="0"
                value={quantities.vip}
                onChange={(e) =>
                  handleQuantityChange("vip", parseInt(e.target.value))
                }
              />
            </div>
            <div>
              Box (Rs.{movie.ticketBox}):
              <input
                type="number"
                min="0"
                value={quantities.box}
                onChange={(e) =>
                  handleQuantityChange("box", parseInt(e.target.value))
                }
              />
            </div>
          </div>
        </div>

        {/* Seat Selection */}
        <div className="booking-item">
          <label>Select Seats ({selectedSeats.length}/{totalTickets})</label>
          <div className="seat-map">
            {/* Box Seats */}
            {["BX1", "BX2"].map((row) => (
              <div key={row} className="seat-row box-seat-row">
                {[1, 2, 3, 4, 5, 6].map((num) => {
                  const seatId = `${row}-${num}`;
                  const isBooked = bookedSeats.includes(seatId);
                  return (
                    <div
                      key={seatId}
                      className={`seat box ${selectedSeats.includes(seatId) ? "selected" : ""} ${isBooked ? "booked" : ""}`}
                      onClick={() => !isBooked && toggleSeat(seatId)}
                    >
                      {seatId}
                    </div>
                  );
                })}
              </div>
            ))}

            {/* VIP Seats */}
            {["V1", "V2"].map((row) => (
              <div key={row} className="seat-row vip-seat-row">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
                  const seatId = `${row}-${num}`;
                  const isBooked = bookedSeats.includes(seatId);
                  return (
                    <div
                      key={seatId}
                      className={`seat vip ${selectedSeats.includes(seatId) ? "selected" : ""} ${isBooked ? "booked" : ""}`}
                      onClick={() => !isBooked && toggleSeat(seatId)}
                    >
                      {seatId}
                    </div>
                  );
                })}
              </div>
            ))}

            {/* Normal Seats */}
            {["N1", "N2", "N3", "N4", "N5"].map((row) => (
              <div key={row} className="seat-row normal-seat-row">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                  const seatId = `${row}-${num}`;
                  const isBooked = bookedSeats.includes(seatId);
                  return (
                    <div
                      key={seatId}
                      className={`seat normal ${selectedSeats.includes(seatId) ? "selected" : ""} ${isBooked ? "booked" : ""}`}
                      onClick={() => !isBooked && toggleSeat(seatId)}
                    >
                      {seatId}
                    </div>
                  );
                })}
              </div>
            ))}

            {/* Screen */}
            <div className="screen">SCREEN</div>
          </div>
        </div>

        {/* Proceed */}
        <button className="proceed-btn" onClick={handleProceed}>
          Proceed
        </button>
      </div>
    </div>
  );
};

export default BookNow;
