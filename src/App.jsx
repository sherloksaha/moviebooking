import "./App.css";
import CinemaSeatBooking from "./components/cinema-seat-booking";
import Headings from "./components/Headings";
import Screen from "./components/Screen";

function App() {
  return (
    <div className="w-full min-h-screen bg-gray-50 p-4">
      <Headings
        title="Cinema Seat Booking"
        subTitle="Select your seats for the movie"
      />
      <CinemaSeatBooking
        layout={{
          rows: 8,
          seatsPerRow: 12,
          aislePositions: 5,
        }}
        seatTypes={{
          regular: {
            name: "Regular",
            color: "#99ffcc",
            price: 10,
            rows: [0, 1, 2],
          },
          vip: { name: "VIP", price: 20, color: "#009933", rows: [3, 4, 5] },
          couple: {
            name: "Couple",
            color: "#ff0066",
            price: 30,
            rows: [6, 7],
          },
        }}
        bookedSeats={["C4", "D5", "E6"]}
        currency="Rs"
        onBookingComplete={() => {}}
      />
    </div>
  );
}

export default App;
