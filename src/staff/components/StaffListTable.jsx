import React from "react";
import { useStaffList } from "../hooks/useStaffList";
import { bouncy } from "ldrs";
import StaffListRow from "./StaffListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";

bouncy.register();
const StaffListTable = () => {
  const {
    staffData,
    loading,
    handleDelete,
    isDeleting,
    setPage,
    size,
    currentPage: page,
    totalPages,
    totalItems,
    deletePopup,
    handleDeletePopup,
    handleDeleteCancel,
  } = useStaffList();
  // console.log("staffData is",staffData)

  return (
    <>
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full min-w-max text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left font-serif">
              <th className="p-3">No.</th>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">NRC</th>
              <th className="p-3 text-[14px] font-serif    max-w-[80px]">
                Date of Birth
              </th>
              <th className="p-3 text-[14px] font-serif     max-w-[80px]">
                Joined Date
              </th>
              <th className="p-3">Position</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="11" className="py-10 text-center">
                  <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                </td>
              </tr>
            ) : !Array.isArray(staffData) || staffData.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            ) : (
              staffData.map((staff, idx) => (
                <StaffListRow
                  staff={staff}
                  key={staff.id}
                  handleDelete={handleDelete}
                  isDeleting={isDeleting}
                  idx={idx}
                  no={page * size + idx + 1}
                  deletePopup={deletePopup}
                  handleDeletePopup={handleDeletePopup}
                  handleDeleteCancel={handleDeleteCancel}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-2">
        <Pagination
          currentPage={page} // 0-based page index
          totalPages={totalPages} // total page count
          size={size} // items per page
          totalItems={totalItems} // total count of items
          handlePageChange={setPage} // page click handler
        />
      </div>
    </>
  );
};

export default StaffListTable;
