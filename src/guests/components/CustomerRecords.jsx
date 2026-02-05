
import React from "react";
import CustomerRecordRow from "./CustomerRecordRow";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";

const CustomerRecords = ({ data, loading, page, size, totalItems, totalPages, setPage, setSize }) => {
 
  return (
    <>
      <div className="overflow-x-auto shadow-md rounded bg-white">
        <table className="w-full text-sm table-auto border-collapse rounded-lg">
          <thead>
            <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4">
              <th className="p-3">No.</th>
              <th className="p-3">Name</th>
              <th className="p-3">Check-in Date</th>
              <th className="p-3">Check-out Date</th>
              <th className="p-3">Room No</th>
              <th className="p-3">Days</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="11" className="py-10 text-center">
                  <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                </td>
              </tr>
            ) : data?.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            ) : (
              Array.isArray(data) &&
              data.map((guest, idx) => (
                <CustomerRecordRow
                  key={guest.id}
                  currentGuest={guest}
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
          currentPage={page}
          totalPages={totalPages}
          size={size}
          totalItems={totalItems}
          handlePageChange={setPage}
          handleLimitChange={setSize}
        />
      </div>
    </>
  );
};

export default CustomerRecords;
