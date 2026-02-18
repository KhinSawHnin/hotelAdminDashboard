import React from "react";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";
import { formatMyanmarDateTime, getTodayAtNoon } from "../../utils/date";
import DeletePopup from "../../common/components/DeletePopup";
import { FaRegCircle } from "react-icons/fa";

const ReservationListRow = ({
  reservation,
  isDeleting,
  handleDelete,
  no,
  authData,
  deletePopup,
  handleDeletePopup,
  handleDeleteCancel,
}) => {
  const stayTypeColor = {
    NORMAL: "bg-[#cc66ff]", // Purple
    LONG: "bg-red-600", // Pink
    SECTION: "bg-[#ffb31a]", // Orange
  };

  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-4 ">{no}</td>

      <td className="p-4 ">{reservation.guestName || "None"}</td>

      <td className="p-4">{formatMyanmarDateTime(reservation.checkInTime)}</td>

      {/* <td className="p-4">{formatMyanmarDateTime(reservation.checkOutTime)}</td> */}
      <td className="p-4 ">{reservation.registerStaff || "None"}</td>
      <td className="p-4 ">
        {reservation.checkInStaff ? (
          reservation.checkInStaff
        ) : (
          <span className="px-2 py-1 rounded bg-yellow-100 text-regal-pink font-medium">
            Not CheckIn yet
          </span>
        )}
      </td>

      <td className="p-4 ">{reservation.roomNo || "None"}</td>
      <td className="p-4 ">
        <span
          className={`px-3 py-1 rounded-full text-white text-sm font-medium ${
            stayTypeColor[reservation.stayType] || "bg-gray-400"
          }`}
        >
          {reservation.stayType || "None"}
        </span>
      </td>
      <td className="p-3  text-nowrap ">
        <FaRegCircle
          className={`size-4 rounded-full text-cyan-50 ${
            reservation.status === "CHECK_IN" ? "bg-green-500" : "bg-[#66ccff]"
          }`}
        />
      </td>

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
          <>
            <button
              onClick={() => handleDeletePopup(reservation.id)}
              className="hover:scale-110 transition-transform duration-150 cursor-pointer"
            >
              {/* <BiTrash className="size-6 text-red-600" /> */}
              <BiTrash className="size-5 text-red-600" />
            </button>
            {deletePopup.isOpen && deletePopup.popupData === reservation.id && (
              <>
                <DeletePopup
                  handleDelete={() => handleDelete(reservation.id)}
                  handleDeleteCancel={handleDeleteCancel}
                  isDeleting={isDeleting}
                />
              </>
            )}
          </>
        )}
      </td>
    </tr>
  );
};

export default ReservationListRow;
