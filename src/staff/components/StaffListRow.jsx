import React from "react";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";
import { Link } from "react-router-dom";
import image from "../../assets/images.png";
const StaffListRow = ({ staff, isDeleting, handleDelete,no }) => {
  return (
    // <tr 
    //   className={`hover:bg-gray-100 h-[50px] ${
    //     staff.enabled ? "text-black" : "text-gray-400 italic"
    //   }`}
    // >
    //   <td className="p-4 font-serif">{no}</td>
    //   <td className="p-4 font-serif">
    //     <img src={staff.image || image} className="size-8 rounded-full" />
    //   </td>
    //   <td className="p-4 font-serif">{staff.name || "None"}</td>
    //   {/* <td className="p-4 font-serif">{staff.email || "None"}</td> */}
    //   <td className="p-4 font-serif">{staff.nrc || "None"}</td>
    //   <td className="p-4 font-serif">{staff.birthDate || "None"}</td>
    //   <td className="p-4 font-serif">{staff.joinDate || "None"}</td>
    //   <td className="p-4 font-serif">{staff.position || "None"}</td>

    //   <td className="p-4 font-serif flex gap-4">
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
  <td className="p-4  text-sm font-serif text-center">
  <span className="md:hidden text-gray-500 font-semibold">No: </span>
  {no}
</td>


  {/* Image */}
  <td className="block md:table-cell p-4 font-serif text-sm md:text-base text-center">
    <div className="flex items-center gap-3 md:block">
      <span className="md:hidden text-gray-500 font-semibold">Image: </span>
      <img
        src={staff.image || image}
        className="w-10 h-10 md:w-7 md:h-7 rounded-full shadow-sm"
      />
    </div>
  </td>

  {/* Name */}
  <td className="block md:table-cell p-4 text-sm md:text-sm font-serif  md:text-nowrap text-center text-center">
    <span className="md:hidden text-gray-500 font-semibold">Name: </span>
    {staff.name || "None"} 
  </td>

  {/* NRC */}
  <td className="block md:table-cell p-4 text-sm md:text-sm font-serif  md:text-nowrap text-center">
    <span className="md:hidden text-gray-500 font-semibold">NRC: </span>
    {staff.nrc || "None"}
  </td>

  {/* Birth Date */}
  <td className="block md:table-cell p-4 text-sm md:text-sm font-serif  md:text-nowrap text-center">
    <span className="md:hidden text-gray-500 font-semibold">Birth: </span>
    {staff.birthDate || "None"}
  </td>

  {/* Join Date */}
  <td className="block md:table-cell p-4 text-sm md:text-sm font-serif  md:text-nowrap text-center">
    <span className="md:hidden text-gray-500 font-semibold">Join: </span>
    {staff.joinDate || "None"}
  </td>

  {/* Position */}
  <td className="block md:table-cell p-4 text-sm md:text-sm font-serif  md:text-nowrap text-center font-medium">
    <span className="md:hidden text-gray-500 font-semibold">Position: </span>
    {staff.position || "None"}
  </td>

  {/* Action Buttons */}
  <td className="block md:table-cell p-4">
    <div className="flex gap-5 items-center md:justify-center">
      <Link
        to={`/dashboard/staff_detail/${staff.id}`}
        className="hover:scale-110 transition-transform duration-150"
      >
        <TbListDetails className="text-yellow-600 w-6 h-6 md:size-5 drop-shadow-sm" />
      </Link>

      <Link
        to={`/dashboard/staff_edit/${staff.id}`}
        className="hover:scale-110 transition-transform duration-150"
      >
        <BiEdit className="text-blue-600 w-6 h-6 md:size-5  drop-shadow-sm" />
      </Link>

      <button
        onClick={() => handleDelete(staff.id)}
        className="hover:scale-110 transition-transform duration-150"
      >
        {isDeleting ? (
          <l-bouncy size="20" speed="1.8" color="red"></l-bouncy>
        ) : (
          <BiTrash className="text-red-600 w-6 h-6 md:size-5  drop-shadow-sm" />
        )}
      </button>
    </div>
  </td>
</tr>
  );
};

export default StaffListRow;
