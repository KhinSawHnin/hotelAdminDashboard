import React from 'react'
import { Link } from 'react-router-dom'
import { MdKeyboardDoubleArrowRight } from 'react-icons/md'
import usePaymentDetail from '../hooks/usePaymentDetail'
import NotFoundData from '../../common/components/NotFoundData'
import { ImSpinner3 } from 'react-icons/im'
import { BiEdit } from 'react-icons/bi'
import ExpediaPopup from './ExpediaPopup'
const PaymentDetail = () => {
  const { payment, loading,expediaPopup,
    handleExpediaCancel,
    handleExpediaPopup } = usePaymentDetail();
  return (
   <div className="px-8 py-5 ">
      <div className="flex items-center gap-2 font-semibold text-gray-600 text-xl "><Link to="/dashboard/balance_payment" className='underline'>
        Income List
      </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
       <h2 className="">
            Income Detail
          </h2></div>
      <div className="space-y-4 mt-5 max-w-full bg-white shadow-2xl py-5 rounded-lg ">
         <div className="flex  justify-between gap-3 items-center">
              <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 ml-4">
               Income Detail
          </h2>
        </div>
        <div className="flex flex-col text-base gap-6 divide-gray-600 p-5">
          <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Paymet Date</h3>
            <p className="">{ payment.paymentDate}</p>
          </div>
          {/* <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Amount</h3>
            <p className="">{ payment.amount} MMK</p>
          </div> */}
           <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Payment Method</h3>
            <p className="">{payment?.amountAndMethods?.map((item)=>item).join(",")}</p>
            {payment?.amountAndMethods?.some(item => item.includes("EXPEDIA")) && (
              <button type="button" onClick={handleExpediaPopup}
                className="flex gap-2 text-blue-600 items-center cursor-pointer">
                <span className="">Edit</span>
                <BiEdit className="size-5 " />
              </button>
            )}
            {expediaPopup.isOpen && (
              <ExpediaPopup handleExpediaCancel={handleExpediaCancel} amount={payment?.amountAndMethods?.[0]?.split(" ")[0]} notes={ payment.notes} />
            )}
          </div>
           <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Reservation Id</h3>
            <p className="">{ payment.reservationId}</p>
          </div>
           <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Guest Name</h3>
            <p className="">{ payment.guestName}</p>
          </div>
           <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Room No.</h3>
            <p className="">{ payment.roomNo}</p>
          </div>
           <div className="flex items-center gap-4">
            <h3 className="w-1/5 font-semibold">Notes</h3>
            <p className="">{ payment.notes}</p>
          </div>
          </div>
      </div>
       <h2 className="py-3 font-semibold text-lg">
            Payment Voucher List
      </h2>
      <div className="lg:overflow-x-auto md:overflow-x-scroll shadow-md rounded p-4 bg-white max-w-full my-4">
     
        <table className="w-full text-sm lg:table-auto md:table-fixed border-collapse  rounded-lg ">
         
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">Voucher No.</th>
              <th className="p-3 ">Room Type</th>
              <th className="p-3 ">payment Date</th>
              <th className="p-3 ">Guest Name</th>
              <th className="p-3 ">Room No.</th>
              <th className="p-3 ">Price</th>
              <th className="p-3 ">Payment Status</th>
              <th className="p-3 ">Notes</th>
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
            ) : payment?.vouchers?.length > 0 ? (
              <>
                {payment?.vouchers?.map((v, i) => (
                  <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                    <td className="p-4 ">{v.voucherNo}</td>
                    <td className="p-4 ">{v.type}</td>
                   
                    <td className="p-4 ">{v.date}</td>
                   
                    <td className="p-4 ">{v.guestName}</td>
                    <td className="p-4 ">{v.roomNo}</td>
                    <td className="p-4 ">{v.price}</td>
                    <td className="p-4 ">{v.isPaid === true ? "Paid" :'Unpaid'}</td>
                    <td className="p-4 ">{v.notes}</td>
                  </tr>
                ))}
              </>
            ) : (<td colSpan={8} className="py-6">
              <div className="flex justify-center"><NotFoundData /></div></td>)}
            </tbody>
        </table>
        </div>
      </div>
  )
}

export default PaymentDetail