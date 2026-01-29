import React from "react";
import useRefund from "../hooks/useRefund";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";
import { ImSpinner3 } from "react-icons/im";
import { FaSearch } from "react-icons/fa";
const Refund = () => {
  const { refund, loading, totalItems, totalPages, page, size, setPage,
     setSelected,setSelectedToDate,
    setType,
    handleInputChange,
    startOfMonth,
    endOfMonth
   } =
    useRefund();

  return (
    <div className="px-8">
      <div className="flex justify-between items-center py-5">
        <h2 className=" text-xl font-semibold text-[#C51114BD] py-5">
          Refund List
        </h2>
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
            {["DEPOSIT_REFUND",
    "PAYMENT_REFUND"]?.map((item, i) => (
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
      <div className="overflow-x-auto shadow-md rounded max-w-full p-4 bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Refund Date</th>
              <th className="p-3 ">Refund Amount</th>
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
            ) : refund?.length > 0 ? (
              <>
                {refund?.map((re, i) => (
                  <tr className="hover:bg-gray-100 h-[50px] text-black" key={i}>
                    <td className="p-4 ">{size * page + i + 1}</td>
                    <td className="p-4 ">{re.refundDate}</td>
                    <td className="p-4 ">{re.amount}</td>
                    <td className="p-4 ">{re.notes}</td>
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

export default Refund;
