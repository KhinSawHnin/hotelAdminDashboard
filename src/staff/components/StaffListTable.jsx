import React from "react";
import { BiEdit, BiTrash } from "react-icons/bi";
import { TbListDetails } from "react-icons/tb";
import { Link } from "react-router-dom";
import image from "../../assets/images.png";
import { useStaffList } from "../hooks/useStaffList";
import { bouncy } from "ldrs";

bouncy.register();
const StaffListTable = () => {
  const {
    staffData,
    loading,
    error,
    totalPages,
    totalItems,
    handleDelete,
    isDeleting,
  } = useStaffList();

  return (
    <>
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Image</th>
              <th className="p-3 font-serif">Name</th>
              {/* <th className="p-3 font-serif">Email</th> */}
              <th className="p-3 font-serif">NRC</th>
              <th className="p-3 font-serif">Date of Birth</th>
              <th className="p-3 font-serif">Joined Date</th>
              <th className="p-3 font-serif">Position</th>

              <th className="p-3 font-serif">Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(staffData) &&
              staffData.map((staff, idx) => (
                <tr
                  key={idx}
                  className={`hover:bg-gray-100 h-[50px] ${
                    staff.enabled ? "text-black" : "text-gray-400 italic"
                  }`}
                >
                  <td className="p-4 font-serif">{idx + 1}</td>
                  <td className="p-4 font-serif">
                    <img
                      src={staff.image || image}
                      className="size-8 rounded-full"
                    />
                  </td>
                  <td className="p-4 font-serif">{staff.name || "None"}</td>
                  {/* <td className="p-4 font-serif">{staff.email || "None"}</td> */}
                  <td className="p-4 font-serif">{staff.nrc || "None"}</td>
                  <td className="p-4 font-serif">
                    {staff.birthDate || "None"}
                  </td>
                  <td className="p-4 font-serif">{staff.joinDate || "None"}</td>
                  <td className="p-4 font-serif">{staff.position || "None"}</td>

                  <td className="p-4 font-serif flex gap-4">
                    <Link
                      to={`/dashboard/staff_detail/${staff.id}`}
                      className="hover:scale-110 transition-transform duration-150"
                    >
                      <TbListDetails className="size-5 text-yellow-600" />
                    </Link>
                    <Link
                       to={`/dashboard/staff_edit/${staff.id}`}
                      className="hover:scale-110 transition-transform duration-150"
                    >
                      <BiEdit className="size-5 text-blue-600" />
                    </Link>
                    <button
                      onClick={() => {
                        handleDelete(staff.id);
                      }}
                      className="hover:scale-110 transition-transform duration-150"
                    >
                      {/* <BiTrash className="size-6 text-red-600" /> */}
                      <div className="flex items-center gap-3">
                        {isDeleting ? (
                          <l-bouncy
                            size="20"
                            speed="1.75"
                            color="red"
                          ></l-bouncy>
                        ) : (
                          <>
                            <BiTrash className="size-5 text-red-600" />
                          </>
                        )}
                      </div>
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

export default StaffListTable;
