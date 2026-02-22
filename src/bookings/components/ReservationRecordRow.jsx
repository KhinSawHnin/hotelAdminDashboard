import React from "react";
import { Link } from "react-router-dom";
import { TbListDetails } from "react-icons/tb";
import { FaRegCircle } from "react-icons/fa";
import { formatMyanmarDateTime } from "../../utils/date";

const ReservationRecordRow = ({ reservationRecord, no }) => {
  const statusColor = {
    BOOKING: "bg-blue-600",
    CHECK_IN: "bg-green-600",
    CHECK_OUT: "bg-gray-500",
    CANCELED: "bg-red-600",
  };

  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 ">{no}</td>

      <td className="p-4 ">{reservationRecord.guestName || "None"}</td>
      {/* <td className="p-4 ">{reservationRecord.email || "None"}</td> */}
      <td className="p-4 ">
        {formatMyanmarDateTime(reservationRecord.checkInTime) || "None"}
      </td>
      <td className="p-4">
        {reservationRecord.checkOutTime ? (
          formatMyanmarDateTime(reservationRecord.checkOutTime)
        ) : (
          <span className="px-2 py-1 rounded bg-yellow-100 text-regal-pink font-medium">
            Not checked out yet
          </span>
        )}
      </td>

      <td className="p-4 ">{reservationRecord.checkOutStaff || "None"}</td>
      <td className="p-4 ">{reservationRecord.roomNo || "None"}</td>
      <td className="p-4 ">{reservationRecord.daysOfStay || 0}</td>
      <td className="p-4 font-semibold">
        <FaRegCircle
          className={`size-4 rounded-full text-cyan-50 ${
            statusColor[reservationRecord?.status]
          }`}
        />
      </td>

      <td className="p-4  flex gap-4">
        <Link
          to={`/dashboard/reservation_detail/${reservationRecord.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <TbListDetails className="size-5 text-yellow-600" />
        </Link>
      </td>
    </tr>
  );
};

export default ReservationRecordRow;
