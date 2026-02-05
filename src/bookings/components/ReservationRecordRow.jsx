import React from "react";
import { formatCreatedAt } from "../../utils/date";
import { Link } from "react-router-dom";
import { TbListDetails } from "react-icons/tb";
import { FaRegCircle } from "react-icons/fa";

const ReservationRecordRow = ({ reservationRecord, no }) => {
  const statusColor = {
    BOOKING: "bg-blue-600",
    ACTIVE: "bg-green-600",
    FINISHED: "bg-gray-500",
    CANCELED: "bg-red-600",
  };

  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 ">{no}</td>

      <td className="p-4 ">{reservationRecord.guestName || "None"}</td>
      {/* <td className="p-4 ">{reservationRecord.email || "None"}</td> */}
      <td className="p-4 ">
        {formatCreatedAt(reservationRecord.checkInTime) || "None"}
      </td>
      <td className="p-4 ">
        {reservationRecord.checkOutTime
          ? formatCreatedAt(reservationRecord.checkOutTime)
          : "None"}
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
