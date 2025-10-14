import React from "react";
import { useStaffList } from "../hooks/useStaffList";
import { bouncy } from "ldrs";
import StaffListRow from "./StaffListRow";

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
              staffData.map((staff,idx) => (
               <StaffListRow staff={staff} key={staff.id}  handleDelete={handleDelete} isDeleting={isDeleting} idx={idx}/>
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
