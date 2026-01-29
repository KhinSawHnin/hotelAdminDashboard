import React from "react";
import usePaymentList from "../hooks/usePaymentList";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";
import { TbListDetails } from "react-icons/tb";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
const PaymentList = () => {
  const {
    paymentList,
    loading,
    error,
    totalItems,
    totalPages,
    page,
    setPage,
    setSelected,
    setSelectedToDate,
    handleInputChange,
    setType,
    size,
    setQuery,
    startOfMonth,
    endOfMonth
  } = usePaymentList();
  // console.log("payment list",paymentList)
  return (
    <div className="px-8 py-4">
      <div className="flex justify-between items-center py-5">
        <h2 className="text-xl font-semibold text-[#C51114BD]">Income List</h2>

        <div className="flex md:flex-col sm:flex-col lg:flex-row gap-4 md:items-start sm:items-start items-center">
          {/* Date inputs */}
          <div className="flex gap-2 w-[300px]">
            <input
              type="date"
              defaultValue={startOfMonth}
              className="text-base flex-1 min-w-0 text-red-800 bg-white border-red-800 border py-1.5 rounded-lg px-2 shadow-sm focus:ring-2 focus:ring-red-300"
              onChange={(e) => setSelected(e.target.value)}
            />
            <input
              type="date"
              defaultValue={endOfMonth}
              className="text-base flex-1 min-w-0 text-red-800 bg-white border-red-800 border py-1.5 rounded-lg px-2 shadow-sm focus:ring-2 focus:ring-red-300"
              onChange={(e) => setSelectedToDate(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
          {/* Select input */}
          <select
            onChange={(e) => setType(e.target.value)}
            className="w-[180px] rounded-lg p-2 shadow-sm focus:ring-2 text-red-800 bg-white border-red-800 border focus:ring-red-300"
          >
            <option value="">Select Income Type</option>
            {["ROOM_RENT", "SERVICE_CHARGES", "FOOD_CHARGES"].map((item, i) => (
              <option key={i} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Search input */}
          <div className="relative w-[200px]">
            <input
              onChange={handleInputChange}
              type="text"
              placeholder="Search. . ."
              className="w-full border-b px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
            />
            <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
            </div>
            </div>
        </div>
      </div>

      <div className="overflow-x-auto shadow-md rounded p-4 bg-white max-w-full my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4 ">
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
            ) : paymentList.length > 0 ? (
              <>
                {paymentList?.map((payment, i) => (
                  <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                    <td className="p-4 ">{page * size + i + 1}</td>
                    <td className="p-4 ">{payment.paymentDate}</td>
                    <td className="p-4 ">{payment.guestName}</td>
                    <td className="p-4 ">{payment.roomNo}</td>
                    <td className="p-4 ">{payment.amount}</td>
                    <td className="p-4 ">{payment.paymentMethod}</td>
                    <td className="p-4 ">{payment.reservationId}</td>
                    <td className="p-4 ">
                      <div className="flex gap-4">
                        <Link
                          to={`/dashboard/balance_refundDetail/${payment.id}`}
                          className="hover:scale-110 transition-transform duration-150"
                        >
                          <TbListDetails className="size-5 text-yellow-600" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </>
            ) : (
              <td colSpan={8} className="py-6">
                <div className="flex justify-center">
                  <NotFoundData />
                </div>
              </td>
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
    </div>
  );
};

export default PaymentList;
