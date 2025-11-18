import React from 'react'
import usePaymentList from '../hooks/usePaymentList';
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from '../../common/components/Pagination';
const PaymentList = () => {
  const {paymentList,loading,
    error,totalItems,
    totalPages,
    page,
    setPage,
    size } = usePaymentList();
  console.log("payment list",paymentList)
  return (
    <>
     <h2 className="font-serif text-xl font-semibold text-[#C51114BD] p-5">Income List</h2>
    <div className="overflow-x-auto shadow-md rounded p-4 bg-white my-4">
     
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
         
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
            <th className="p-3 font-serif">Date</th>
            <th className="p-3 font-serif">Name</th>
            <th className="p-3 font-serif">Room No.</th>
            <th className="p-3 font-serif">Amount</th>
            <th className="p-3 font-serif">Payment Method</th>
            <th className="p-3 font-serif">Reservation ID</th>
            <th className="p-3 font-serif">Notes</th>
         </tr>
        </thead>
        <tbody>
         {loading ? (
                  <tr>
            <td colSpan={8} className="py-6">
              <div className="flex justify-center">
                <ImSpinner3 className="size-12" />
              </div>
            </td>
          </tr>
          ) : paymentList.length >0? (
            <>
              {paymentList?.map((payment, i) => (
                <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                  <td className="p-4 font-serif">{page*size+i + 1}</td>
                  <td className="p-4 font-serif">{payment.paymentDate}</td>
                  <td className="p-4 font-serif">{payment.guestName}</td>
                  <td className="p-4 font-serif">{payment.roomNo}</td>
                  <td className="p-4 font-serif">{payment.amount}</td>
                  <td className="p-4 font-serif">{payment.paymentMethod}</td>
                  <td className="p-4 font-serif">{payment.reservationId}</td>
                  <td className="p-4 font-serif">{payment.notes}</td>
                </tr>
              ))}
            </>
          ): ( <td colSpan={8} className="py-6">
              <div className="flex justify-center"><NotFoundData/></div></td>)}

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

export default PaymentList