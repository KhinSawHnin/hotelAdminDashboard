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

// console.log("reservationData",reservationData)
  return (
    <>
       <div className="p-6 pt-0">
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85  text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Name</th>
              <th className="p-3 ">Check-in Date Time</th>
               <th className="p-3 ">Registered Staff</th>
               <th className="p-3 ">Check-In Staff</th>
              {/* <th className="p-3 ">Check-out Date Time</th> */}
              <th className="p-3 ">Room No</th>
              {/* <th className="p-3 ">Days</th> */}
              
              <th className="p-3 ">Type</th>
              <th className="p-3 ">Status</th>
              <th className="p-3 ">Action</th>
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
