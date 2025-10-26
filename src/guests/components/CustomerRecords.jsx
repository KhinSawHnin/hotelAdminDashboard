import React from 'react'
import { useCurrentGuestList } from '../hooks/useCurrentGuestList'
import CustomerRecordRow from './CustomerRecordRow';
import { ImSpinner3 } from 'react-icons/im';
import NotFoundData from "../../common/components/NotFoundData";

const CustomerRecords = () => {
  const { currentGuestData,
    loading,
    error,
    totalPages,
    totalItems}=useCurrentGuestList();
  return (
    <>
      <div className="overflow-x-auto shadow-md rounded  bg-white">

    <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
      <thead>
        <tr className="bg-[#9D505196] text-white text-left rounded-lg px-4">
          <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Name</th>
              <th className="p-3 font-serif">Check-in Date</th>
              <th className="p-3 font-serif">Check-out Date</th>
              <th className="p-3 font-serif">Room No</th>
              <th className="p-3 font-serif">Days</th>
        </tr>
      </thead>
      <tbody>
            {loading ? (
              <tr>
                <td colSpan="11" className="py-10 text-center">
                  <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                </td>
              </tr>
            ) : currentGuestData?.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            ) : (
              Array.isArray(currentGuestData) &&
              currentGuestData.map((currentGuest, idx) => (
                <CustomerRecordRow
                 currentGuest={currentGuest}
                  key={currentGuest.id}
                 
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
    </>
  )
}

export default CustomerRecords