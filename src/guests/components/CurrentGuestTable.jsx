import React from 'react'
import CurrentGuestRow from './CurrentGuestRow';
import { useCurrentGuestList } from '../hooks/useCurrentGuestList';
import { ImSpinner3 } from 'react-icons/im';
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from '../../common/components/Pagination';
const CurrentGuestTable = () => {
  

 const { 
  currentGuestData,
    loading,
    error,
    setPage,
    size,
    setSize,
    currentPage:page,
   totalItems,
    totalPages
  }=useCurrentGuestList();

  // console.log(" currentGuestData", currentGuestData)
  
  return (
    <>
    
    <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
         
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Name</th>
              <th className="p-3 ">Check-in Date</th>
              <th className="p-3 ">Check-out Date</th>
              <th className="p-3 ">Room No</th>
              <th className="p-3 ">Days</th>
              {/* <th className="p-3 ">Action</th> */}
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
              currentGuestData.map((recordGuest, idx) => (
                <CurrentGuestRow
                 recordGuest={recordGuest}
                  key={recordGuest.id}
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
              totalPages={totalPages} // total page count
              size={size} // items per page
              totalItems={totalItems} // total count of items
              handlePageChange={setPage} // page click handler
              
            />
          </div>
    
    </>
  )
}

export default CurrentGuestTable