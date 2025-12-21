import React from "react";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";
import { Link } from "react-router-dom";
import image from "../../assets/images.png";
import DeletePopup from "../../common/components/DeletePopup";
const StaffListRow = ({
  staff,
  isDeleting,
  handleDelete,
  no,
  deletePopup,
  handleDeletePopup,
  handleDeleteCancel,
}) => {
  return (
    // <tr 
    //   className={`hover:bg-gray-100 h-[50px] ${
    //     staff.enabled ? "text-black" : "text-gray-400 italic"
    //   }`}
    // >
    //   <td className="p-4 ">{no}</td>
    //   <td className="p-4 ">
    //     <img src={staff.image || image} className="size-8 rounded-full" />
    //   </td>
    //   <td className="p-4 ">{staff.name || "None"}</td>
    //   {/* <td className="p-4 ">{staff.email || "None"}</td> */}
    //   <td className="p-4 ">{staff.nrc || "None"}</td>
    //   <td className="p-4 ">{staff.birthDate || "None"}</td>
    //   <td className="p-4 ">{staff.joinDate || "None"}</td>
    //   <td className="p-4 ">{staff.position || "None"}</td>

    //   <td className="p-4  flex gap-4">
    //     <Link
    //       to={`/dashboard/staff_detail/${staff.id}`}
    //       className="hover:scale-110 transition-transform duration-150"
    //     >
    //       <TbListDetails className="size-5 text-yellow-600" />
    //     </Link>
    //     <Link
    //       to={`/dashboard/staff_edit/${staff.id}`}
    //       className="hover:scale-110 transition-transform duration-150"
    //     >
    //       <BiEdit className="size-5 text-blue-600" />
    //     </Link>
    //     <button
    //       onClick={() => {
    //         handleDelete(staff.id);
    //       }}
    //       className="hover:scale-110 transition-transform duration-150"
    //     >
    //       {/* <BiTrash className="size-6 text-red-600" /> */}
    //       <div className="flex items-center gap-3">
    //         {isDeleting ? (
    //           <l-bouncy size="20" speed="1.75" color="red"></l-bouncy>
    //         ) : (
    //           <>
    //             <BiTrash className="size-5 text-red-600" />
    //           </>
    //         )}
    //       </div>
    //     </button>
    //   </td>
    // </tr>
<tr 
  className={`
    md:table-row table-row mb-4 md:mb-0 rounded-xl
    bg-white shadow-md md:shadow-none 
    border md:border-0 
    transition-all
    ${staff.enabled ? "text-black" : "text-gray-400 italic"}
  `}
>
  {/* No */}
  <td className="p-4  text-sm  text-center">
  <span className="md:hidden text-gray-500 font-semibold">No: </span>
  {no}
</td>

      {/* Image */}
      <td className="block md:table-cell p-4  text-sm md:text-base text-start">
        <div className="flex items-start gap-3 md:block">
          <span className="md:hidden text-gray-500 font-semibold">Image: </span>
          <img
            src={staff.image || image}
            className="size-10 md:w-7 md:h-7 rounded-full shadow-sm"
          />
        </div>
      </td>

      {/* Name */}
      <td className="p-4  text-sm  text-start md:text-sm ">
        <span className="md:hidden text-gray-500 font-semibold">Name: </span>
        {staff.name || "None"}
      </td>

      {/* NRC */}
      <td className="p-4 md:p-0 text-sm  break-words max-w-[80px]">
        <span className="md:hidden text-gray-500 font-semibold">NRC:</span>
        {staff.nrc || "None"}
      </td>

      {/* Birth Date */}
      <td className="p-4  text-sm  text-start md:text-sm">
        <span className="md:hidden text-gray-500 font-semibold">Birth: </span>
        {staff.birthDate || "None"}
      </td>

      {/* Join Date */}
      <td className="p-4  text-sm  text-start md:text-sm">
        <span className="md:hidden text-gray-500 font-semibold">Join: </span>
        {staff.joinDate || "None"}
      </td>

      {/* Position */}
      <td className="p-4  text-sm  text-start md:text-sm font-medium">
        <span className="md:hidden text-gray-500 font-semibold">
          Position:{" "}
        </span>
        {staff.position || "None"}
      </td>

      {/* Action Buttons */}
      <td className="block md:table-cell md:pr-2">
        <div className="flex gap-5 md:gap-2 items-start md:justify-start">
          <Link
            to={`/dashboard/staff_detail/${staff.id}`}
            className="hover:scale-110 transition-transform duration-150"
          >
            <TbListDetails className="text-yellow-600 w-6 h-6 md:size-4.5 drop-shadow-sm" />
          </Link>

          <Link
            to={`/dashboard/staff_edit/${staff.id}`}
            className="hover:scale-110 transition-transform duration-150"
          >
            <BiEdit className="text-blue-600 w-6 h-6 md:size-4.5   drop-shadow-sm" />
          </Link>

          <button
            onClick={handleDeletePopup}
            className="hover:scale-110 transition-transform duration-150"
          >
            <BiTrash className="text-red-600 w-6 h-6 md:size-4.5   drop-shadow-sm" />
          </button>
          {deletePopup.isOpen && (
            <DeletePopup
              handleDelete={() => handleDelete(staff.id)}
              handleDeleteCancel={handleDeleteCancel}
              isDeleting={isDeleting}
            />
          )}
        </div>
      </td>
    </tr>
  );
};

export default StaffListRow;
