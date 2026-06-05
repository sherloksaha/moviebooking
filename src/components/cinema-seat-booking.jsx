import React, { useMemo, useState } from "react";

const CinemaSeatBooking = ({
  layout = {
    rows: 8,
    seatsPerRow: 12,
    aislePositions: 5,
  },
  seatTypes = {
    regular: { name: "Regular", colors: "#99ffcc", price: 10, rows: [0, 1, 2] },
    vip: { name: "VIP", price: 20, colors: "#0000ff", rows: [3, 4, 5] },
    couple: { name: "Couple", colors: "#ff0066", price: 30, rows: [6, 7] },
  },
  bookedSeats,
  onBooking = null,
}) => {
  const getSeatTypes = (row) => {
    for (const seat in seatTypes) {
      if (seatTypes[seat]["rows"]?.includes(row)) {
        return {
          type: seat,
          price: seatTypes[seat].price,
          color: seatTypes[seat].color,
        };
      }
    }
  };

  const getColor = (type) => {
    return seatTypes[type]?.color || seatTypes["regular"].color;
  };
  const getClassName = (seat) => {
    const baseClass =
      "w-12 h-8 m-1 rounded-t-lg border-2 cursor-pointer flex items-center justify-center text-xs";

    if (seat.selected) {
      return `${baseClass} bg-white-500 border-green-700`;
    }
    if (seat.booked) {
      return `${baseClass} bg-gray-500 border-gray-700 `;
    }

    return `${baseClass} bg-[${getColor(seat.type)}]`;
  };

  const initializeSeats = useMemo(() => {
    const seats = [];

    for (let row = 0; row < layout.rows; row++) {
      const seatRows = [];
      const seatTypeInfo = getSeatTypes(row);
      for (let seat = 0; seat < layout.seatsPerRow; seat++) {
        const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
        seatRows.push({
          id: seatId,
          row,
          seat,
          type: seatTypeInfo?.type || "regular",
          price: seatTypeInfo.price || 150,
          color: seatTypeInfo.color,
          booked: bookedSeats.includes(seatId) || false,
          selected: false,
        });
      }
      seats.push(seatRows);
    }

    return seats;
  }, []);
  const [seats, setSeats] = useState(initializeSeats);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const uniqueSeatTypes = Object.entries(seatTypes).map(([key, value]) => ({
    type: key,
    name: value.name,
    price: value.price,
    color: value.color,
  }));
  const handleSeatClick = (rowIndex, seatIndex) => {
    const copyval = seats?.slice();
    const seatsVal = copyval[rowIndex][seatIndex];

    if (seatsVal.booked) return;

    if (seatsVal.selected) {
      copyval[rowIndex][seatIndex].selected = false;
      setSeats(copyval);
      setSelectedSeats((prev) => prev.filter((s) => s.id !== seatsVal.id));
      return;
    }

    copyval[rowIndex][seatIndex].selected =
      !copyval[rowIndex][seatIndex].selected;
    setSeats(copyval);
    setSelectedSeats((pld) => [...pld, copyval[rowIndex][seatIndex]]);
  };

  const bookingMovie = () => {
    if (onBooking) {
      onBooking(selectedSeats);
      return;
    }
    const bookedSeatIds = selectedSeats.map((seat) => seat.id);

    setSeats((allSeats) => {
      return allSeats?.map((eachSeat) =>
        eachSeat?.map((seat) => {
          if (bookedSeatIds?.includes(seat.id)) {
            return { ...seat, booked: true, selected: false };
          } else {
            return seat;
          }
        }),
      );
    });
    setSelectedSeats([]);
    alert("Seat booking done!!");
  };

  const renderSection = (row, startIndex, endIndex, rowIndex) => {
    return (
      <>
        {row?.slice(startIndex, endIndex)?.map((seat, seatIndex) => (
          <div
            key={seat.id}
            onClick={() => handleSeatClick(rowIndex, seatIndex + startIndex)}
            // className={`cursor-pointer w-12 h-8 m-1 rounded ${seat.selected ? "bg-green-500" : `bg-[${seat.color}]`}`}
            className={getClassName(seat)}
          >
            <p className="text-gray-700 text-center flex items-center justify-center h-full font-xs">
              {seat.id}
            </p>
          </div>
        ))}
      </>
    );
  };
  return (
    <>
      <div className="mb-6 overflow-x-auto mt-12">
        <div className="flex flex-col items-center min-w-max">
          {seats?.map((row, rowIndex) => (
            <div key={rowIndex} className="flex flex-row">
              <p className="flex m-[auto] p-2">
                {String.fromCharCode(65 + rowIndex)}
              </p>
              {renderSection(row, 0, layout?.aislePositions, rowIndex)}

              <div className="p-4" />
              {renderSection(
                row,
                layout?.aislePositions,
                layout?.seatsPerRow,
                rowIndex,
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-6 p-4 rounded-lg bg-gray-50">
        {uniqueSeatTypes?.map((seatType) => (
          <div key={seatType.type} className="flex items-center">
            <div
              className="w-6 h-6 mr-2 rounded-lg"
              style={{ backgroundColor: seatType.color }}
            />
            <span>
              {seatType.name} (Rs.{seatType.price}/-)
            </span>
          </div>
        ))}
        <div className="flex items-center">
          <div className="w-6 h-6 mr-2 bg-green-500 border-gray-700  rounded-lg" />
          <span className="text-sm">Selected</span>
        </div>
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-500 border-gray-700 mr-3 rounded-lg" />
          <span className="text-sm">Booked</span>
        </div>
      </div>

      <div className="mt-6 mb-4 p-4 bg-gray-100 rounded-lg">
        <h3 className="font-bold text-lg mb-2">
          Booking Summary:
          {selectedSeats.length > 0 ? (
            <span className="text-green-600">
              {selectedSeats.length} seat(s) selected, Total: Rs.{" "}
              {selectedSeats.reduce((total, seat) => total + seat.price, 0)}/-
            </span>
          ) : (
            <span className="text-gray-600 ps-4">No seats selected</span>
          )}
        </h3>
      </div>

      <button
        disabled={selectedSeats.length === 0}
        onClick={bookingMovie}
        className={`w-full py-3 px-6 rounded-lg font-bold text-lg ${selectedSeats.length > 0 ? "bg-green-500 hover:bg-green-600 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
      >
        Book Now
      </button>
    </>
  );
};

export default CinemaSeatBooking;
