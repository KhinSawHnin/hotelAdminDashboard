import React from "react";
import { BiEdit, BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";
import { useReservationList } from "../hooks/useReservationList";
import ReservationListRow from "./ReservationListRow";
import NotFoundData from "../../common/components/NotFoundData";
import { ImSpinner3 } from "react-icons/im";
import Pagination from "../../common/components/Pagination";

const ReservationListTable = () => {
  const {
    reservationData,
    loading,
    error,
    totalPages,
    totalItems,
    handleDelete,
    isDeleting,
    setPage,
    size,
    setSize,
    currentPage: page,
    authData,
     deletePopup,
    handleDeletePopup,
    handleDeleteCancel
  } = useReservationList();


  return (
    <>
       <div className="p-6 pt-0">
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Name</th>
              <th className="p-3 font-serif">Check-in Date</th>
              <th className="p-3 font-serif">Check-out Date</th>
              <th className="p-3 font-serif">Room No</th>
              <th className="p-3 font-serif">Days</th>
              <th className="p-3 font-serif">Type</th>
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
            ) : reservationData?.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            ) : (
              Array.isArray(reservationData) &&
              reservationData.map((reservation, idx) => (
                <ReservationListRow
                  reservation={reservation}
                  key={reservation.id}
                  no={page * size + idx + 1}
                  handleDelete={handleDelete}
                  isDeleting={isDeleting}
                  idx={idx}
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
            handleLimitChange={setSize} // dropdown change handler
          />
      </div>
     </div>
      
    </>
  );
};

export default ReservationListTable;
