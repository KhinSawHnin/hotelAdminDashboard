import React from "react";
import { Link } from "react-router-dom";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";

const GuestListRow = ({ guest, isDeleting, handleDelete, idx }) => {
  return (
    <tr className={`hover:bg-gray-100 h-[50px] text-black`}>
      <td className="p-3 font-serif">{idx + 1}</td>
      <td className="p-3 font-serif text-nowrap">{guest.name || "None"}</td>
      <td className="p-3 font-serif text-nowrap">{guest.phone || "None"}</td>
      <td className="p-3 font-serif text-nowrap">{guest.email || "None"}</td>
      <td className="p-3 font-serif text-nowrap">{guest.nrc || "None"}</td>
      <td className="p-3 font-serif text-nowrap">
        {guest.occupation || "None"}
      </td>
      <td className="p-3 font-serif text-nowrap">
        {guest.birthDate || "None"}
      </td>
      <td className="p-3 font-serif text-nowrap">{guest.passport || "None"}</td>
      <td className="p-3 font-serif text-nowrap">
        {guest.maritalStatus || "None"}
      </td>
      <td className="p-3 font-serif text-nowrap">{guest.address || "None"}</td>

      <td className="p-4 font-serif flex gap-3">
        <Link
          to={`/dashboard/guests_detail/${guest.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <TbListDetails className="size-5 text-yellow-600" />
        </Link>
        <Link
          to={`/dashboard/guests_edit/${guest.id}`}
          className="hover:scale-110 transition-transform duration-150"
        >
          <BiEdit className="size-5 text-blue-600" />
        </Link>
        <button
          onClick={() => {
            handleDelete(guest.id);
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
      </td>
    </tr>
  );
};

export default GuestListRow;
