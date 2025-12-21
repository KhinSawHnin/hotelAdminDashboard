import React from "react";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";
import { formatCreatedAt } from "../../utils/date";

const ReservationListRow = ({ reservation, isDeleting, handleDelete,no ,authData}) => {

  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 ">{no}</td>

      <td className="p-4 ">{reservation.guestName || "None"}</td>
      {/* <td className="p-4 ">{reservation.email || "None"}</td> */}
      <td className="p-4 ">
        {formatCreatedAt(reservation.checkInTime) || "None"}
      </td>
      <td className="p-4 ">
        {reservation.checkOutTime
          ? formatCreatedAt(reservation.checkOutTime)
          : "None"}
      </td>
      <td className="p-4 ">{reservation.roomNo || "None"}</td>
      <td className="p-4 ">{reservation.daysOfStay || "None"}</td>

      <td className="p-4  flex gap-4">
        <Link
          to={`/dashboard/reservation_detail/${reservation.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <TbListDetails className="size-5 text-yellow-600" />
        </Link>
        {authData?.response?.role !== "STAFF" && (
        <Link
          to={`/dashboard/reservation_edit/${reservation.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <BiEdit className="size-5 text-blue-600" />
        </Link>
        )}
        {authData?.response?.role !== "STAFF" && (
          <button
            onClick={() => {
              handleDelete(reservation.id);
            }}
            className="hover:scale-110 transition-transform duration-150"
          >
            {/* <BiTrash className="size-6 text-red-600" /> */}
            <div className="flex items-center gap-3">
              {isDeleting ? (
                <l-bouncy size="20" speed="1.75" color="red"></l-bouncy>
              ) : (
                <>
                  <BiTrash className="size-5 text-red-600" />
                </>
              )}
            </div>
          </button>
        )}
      </td>
    </tr>
  );
};

export default ReservationListRow;
