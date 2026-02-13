import React from "react";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";
import { FaRegCircle } from "react-icons/fa";
import DeletePopup from "../../common/components/DeletePopup";

const GuestListRow = ({
  guest,
  isDeleting,
  handleDelete,
  no,
  authData,
  deletePopup,
  handleDeletePopup,
  handleDeleteCancel,
}) => {
  const rowClass =
    guest.status === "BLACKLIST"
      ? "text-red-500 italic"
      : guest.status === "WARNING"
      ? "text-yellow-700 font-medium"
      : "text-black";
  return (
    <tr className={`hover:bg-gray-100 h-[50px] ${rowClass}`}>
      <td className="p-3">{no}</td>
      <td className="p-3 text-nowrap">{guest.name || "None"}</td>
      <td className="p-3 text-nowrap">{guest.phone ||"09-XXXXXXXXX"}</td>
      <td className="p-3 text-nowrap">{guest.nrc || "None"}</td>
      <td className="p-3 text-nowrap">{guest.occupation || "None"}</td>

      {/* <td className="p-3 text-nowrap">{guest.passport || "None"}</td> */}
      <td className="p-3  text-nowrap ">
        <FaRegCircle
          className={`size-4 rounded-full text-cyan-50 ${
            guest.status === "GOOD"
              ? "bg-green-500"
              : guest.status === "WARNING"
              ? "bg-yellow-600"
              : guest.status === "BLACKLIST"
              ? "bg-red-500"
              : "bg-gray-400"
          }`}
        />
      </td>

      <td className="p-4 flex gap-3">
        <Link
          to={`/dashboard/guests_detail/${guest.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <TbListDetails className="size-5 text-yellow-600" />
        </Link>
        {authData.response.role !== "STAFF" && (
          <Link
            to={`/dashboard/guests_edit/${guest.id}`}
            className="hover:scale-110 transition-transform duration-150"
          >
            <BiEdit className="size-5 text-blue-600" />
          </Link>
        )}
        {authData.response.role !== "STAFF" && (
          <>
            <button
              onClick={() => handleDeletePopup(guest.id)}
              className="hover:scale-110 transition-transform duration-150"
            >
              <BiTrash className="size-5 text-red-600" />
            </button>
            {deletePopup.isOpen && deletePopup.popupData === guest.id && (
              <>
                <DeletePopup
                  handleDelete={() => handleDelete(guest.id)}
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

export default GuestListRow;
