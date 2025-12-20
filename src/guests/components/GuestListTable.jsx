import React from "react";

import GuestListRow from "./GuestListRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";
import { useGuestList } from "../hooks/useGuestList";

const GuestListTable = () => {
  const {
    guestData,
    loading,
    error,
    setPage,
    size,
    currentPage: page,
    totalPages,
    totalItems,
    handleDelete,
    isDeleting,
    authData,
    deletePopup,
    handleDeletePopup,
    handleDeleteCancel,
  } = useGuestList();

  return (
    <>
      <div className="mx-2  w-full xl:p-4">
        <div className="overflow-x-auto shadow-md rounded  bg-white  ">
          <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
            <thead className="sticky top-0 bg-gray-100 z-10">
              <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
                <th className="p-3 font-serif">No.</th>
                <th className="p-3 font-serif">Name</th>
                <th className="p-3 font-serif">Phone No.</th>
                <th className="p-3 font-serif">NRC</th>
                <th className="p-3 font-serif">Occupation</th>
                <th className="p-3 font-serif">Passport</th>
                <th className="p-3 font-serif">Status</th>
                <th className="p-3 font-serif">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="11" className="py-10 text-center">
                    <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                  </td>
                </tr>
              ) : guestData?.length === 0 ? (
                <tr>
                  <td
                    colSpan="11"
                    className="py-5 text-center text-[#C51114BD]"
                  >
                    <NotFoundData />
                  </td>
                </tr>
              ) : (
                Array.isArray(guestData) &&
                guestData.map((guest, idx) => (
                  <GuestListRow
                    key={guest.id}
                    guest={guest}
                    idx={idx}
                    no={page * size + idx + 1}
                    handleDelete={handleDelete}
                    isDeleting={isDeleting}
                    authData={authData}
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
      </div>
    </>
  );
};

export default GuestListTable;
