import React from "react";
import Pagination from "../../common/components/Pagination";
import { useReservationRecord } from "../hooks/useReservationRecord";
import ReservationRecordRow from "./ReservationRecordRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";

const ReservationRecordTable = () => {
  const {
    reservationRecordData,
    loading,
    error,
    recordTotalPages,
   recordTotalItems,
    setPage,
    size,
    setSize,
    currentPage: page,
  
  } = useReservationRecord();
  //  console.log(" totalItems", totalItems)
  return (
    <>
     <div className="p-6 pt-0">
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Name</th>
              <th className="p-3 ">Check-in Date Time</th>
              <th className="p-3 ">Check-out Date Time</th>
              <th className="p-3 ">Check-out Staff</th>
              <th className="p-3 ">Room No</th>
              <th className="p-3 ">Days</th>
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
            ) : reservationRecordData?.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            ) : (
              Array.isArray(reservationRecordData) &&
              reservationRecordData.map((reservationRecord, idx) => (
                <ReservationRecordRow
                  reservationRecord={reservationRecord}
                  key={reservationRecord.id}
                  no={page * size + idx + 1}
                  idx={idx}
                 
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-2">
        <Pagination
          currentPage={page} // 0-based page index
          totalPages={recordTotalPages} // total page count
          size={size} // items per page
          totalItems={recordTotalItems} // total count of items
          handlePageChange={setPage} // page click handler
          handleLimitChange={setSize} // dropdown change handler
        />
      </div>
      </div>
    </>
  );
};

export default ReservationRecordTable;
