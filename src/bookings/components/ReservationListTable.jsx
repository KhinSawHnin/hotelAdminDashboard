import React from "react";
import { BiEdit, BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";
import { useReservationList } from "../hooks/useReservationList";
import ReservationListRow from "./ReservationListRow";
import NotFoundData from "../../common/components/NotFoundData";
import { ImSpinner3 } from "react-icons/im";

const ReservationListTable = () => {
  const {
    reservationData,
    loading,
    error,
    totalPages,
    totalItems,
    handleDelete,
    isDeleting,
  } = useReservationList();

  return (
    <>
     <div className="mx-2  w-full xl:p-4">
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
                  handleDelete={handleDelete}
                  isDeleting={isDeleting}
                  idx={idx}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end items-center p-3 text-sm">
        <span>{`<< < 1 out of 1 > >>`}</span>
      </div>
     </div>
      
    </>
  );
};

export default ReservationListTable;
