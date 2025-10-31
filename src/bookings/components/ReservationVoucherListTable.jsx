import React from 'react'
import { useReservationVoucherList } from '../hooks/useReservationVoucherList'
import ReservationVoucherListRow from './ReservationVoucherListRow';
import { ImSpinner3 } from 'react-icons/im';
const ReservationVoucherListTable = () => {

    const {financeData,
    loading
   }=useReservationVoucherList();
   console.log("financeData is",financeData)
  return (
      <div className=" w-full  py-6">
      <div className="overflow-x-auto shadow-md rounded  bg-white">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Voucher No.</th>
              <th className="p-3 font-serif"> Date</th>
              <th className="p-3 font-serif">Guest Name</th>
              <th className="p-3 font-serif">Room No.</th>
              <th className="p-3 font-serif">Price</th>
               <th className="p-3 font-serif">Status</th> 
            </tr>
          </thead>
          <tbody>
             {loading ? (
              <tr>
                <td colSpan="11" className="py-10 text-center">
                  <ImSpinner3 className="size-12 animate-spin mx-auto text-[#C51114BD]" />
                </td>
              </tr>
            ) : financeData?.length === 0 ? (
              <tr>
                <td colSpan="11" className="py-5 text-center text-[#C51114BD]">
                  <NotFoundData />
                </td>
              </tr>
            ) : (
              Array.isArray(financeData) &&
              financeData.map((voucher, idx) => (
                <ReservationVoucherListRow
                  voucher={voucher}
                  key={voucher.id}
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
  )
}

export default ReservationVoucherListTable