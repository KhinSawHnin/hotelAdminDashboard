import React from 'react'
import usePaymentList from '../hooks/usePaymentList';
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from '../../common/components/Pagination';
import { TbListDetails } from 'react-icons/tb';
import { Link } from 'react-router-dom';
const PaymentList = () => {
  const {paymentList,loading,
    error,totalItems,
    totalPages,
    page,
    setPage,
    size } = usePaymentList();
  console.log("payment list",paymentList)
  return (
    <div className='px-8'>
     <h2 className=" text-xl font-semibold  text-[#C51114BD]  py-5">Income List</h2>
    <div className="overflow-x-auto shadow-md rounded p-4 bg-white max-w-full my-4">
     
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
         
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">No.</th>
            <th className="p-3 ">Date</th>
            <th className="p-3 ">Name</th>
            <th className="p-3 ">Room No.</th>
            <th className="p-3 ">Amount</th>
            <th className="p-3 ">Payment Method</th>
            <th className="p-3 ">Reservation ID</th>
            <th className="p-3 ">Action</th>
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
                  <td className="p-4 ">{page*size+i + 1}</td>
                  <td className="p-4 ">{payment.paymentDate}</td>
                  <td className="p-4 ">{payment.guestName}</td>
                  <td className="p-4 ">{payment.roomNo}</td>
                  <td className="p-4 ">{payment.amount}</td>
                  <td className="p-4 ">{payment.paymentMethod}</td>
                  <td className="p-4 ">{payment.reservationId}</td>
                  <td className="p-4 "><div className="flex gap-4">
                           <Link
                          to={`/dashboard/balance_refundDetail/${payment.paymentId}`}
                          className="hover:scale-110 transition-transform duration-150"
                        >
                          <TbListDetails className="size-5 text-yellow-600" />
                        </Link></div></td>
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
      </div>
  )
}

export default PaymentList