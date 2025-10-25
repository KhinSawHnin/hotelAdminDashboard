import React from 'react'
import CurrentGuestRow from './CurrentGuestRow';
import { useCurrentGuestList } from '../hooks/useCurrentGuestList';
import { ImSpinner3 } from 'react-icons/im';
import NotFoundData from "../../common/components/NotFoundData";
const CurrentGuestTable = () => {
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
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Name</th>
              <th className="p-3 font-serif">Check-in Date</th>
              <th className="p-3 font-serif">Check-out Date</th>
              <th className="p-3 font-serif">Room No</th>
              <th className="p-3 font-serif">Days</th>
              {/* <th className="p-3 font-serif">Action</th> */}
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
                <CurrentGuestRow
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

export default CurrentGuestTable