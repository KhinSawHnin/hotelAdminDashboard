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

  // console.log("guestData is",guestData)

  return (
    <>
      <div className="p-6 pt-0">
          <div className="overflow-x-auto shadow-md rounded  bg-white">
           <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
            <thead >
              <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4">
                <th className="p-3">No.</th>
                <th className="p-3">Name</th>
                <th className="p-3">Phone No.</th>
                <th className="p-3">NRC Or Passport</th>
                <th className="p-3">Occupation</th>
                {/* <th className="p-3">Passport</th> */}
                <th className="p-3">Status</th>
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
