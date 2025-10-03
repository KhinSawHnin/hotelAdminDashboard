import React from "react";
import { BiEdit, BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";

const ReservationListTable = () => {
  const reservationData = [
    {
      name: "Tester",
      room: "1",
      days: 10,
      checkIn: "2025-01-01",
      checkOut: "2025-01-10",
      no: 1,
    },
    {
      name: "Alice",
      room: "2",
      days: 5,
      checkIn: "2025-01-05",
      checkOut: "2025-01-10",
      no: 2,
    },
    {
      name: "Bob",
      room: "3",
      days: 3,
      checkIn: "2025-01-08",
      checkOut: "2025-01-11",
      no: 3,
    },
    {
      name: "Charlie",
      room: "4",
      days: 7,
      checkIn: "2025-01-10",
      checkOut: "2025-01-17",
      no: 4,
    },
    {
      name: "Diana",
      room: "5",
      days: 2,
      checkIn: "2025-01-12",
      checkOut: "2025-01-14",
      no: 5,
    },
    {
      name: "Ethan",
      room: "6",
      days: 4,
      checkIn: "2025-01-15",
      checkOut: "2025-01-19",
      no: 6,
    },
  ];

  return (
    <>
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Name</th>
              <th className="p-3 font-serif">Check-in Date</th>
              <th className="p-3 font-serif">Check-out Date</th>
              <th className="p-3 font-serif">Room No</th>
              <th className="p-3 font-serif">Days</th>
              <th className="p-3 font-serif">Action</th>
            </tr>
          </thead>
          <tbody>
            {reservationData.map((reservation, idx) => (
              <tr key={idx} className=" hover:bg-gray-100 h-[50px]">
                <td className="p-4 font-serif">{idx + 1}</td>
                <td className="p-4 font-serif">{reservation.name}</td>
                <td className="p-4 font-serif">{reservation.checkIn}</td>
                <td className="p-4 font-serif">{reservation.checkOut}</td>
                <td className="p-4 font-serif">{reservation.room}</td>
                <td className="p-4 font-serif">{reservation.days}</td>
                <td className="p-2 font-serif flex gap-4">
                  <Link
                    title="Edit"
                    className="hover:scale-110 transition-transform duration-150"
                  >
                    <BiEdit className="size-6 text-blue-600" />
                  </Link>
                  <button
                    title="Delete"
                    className="hover:scale-110 transition-transform duration-150"
                  >
                    <BiTrash className="size-6 text-red-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end items-center p-3 text-sm">
        <span>{`<< < 1 out of 1 > >>`}</span>
      </div>
    </>
  );
};

export default ReservationListTable;
