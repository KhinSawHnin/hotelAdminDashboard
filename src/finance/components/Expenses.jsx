import React from "react";
import useExpense from "../hooks/useExpense";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import { BiEdit, BiTrash } from "react-icons/bi";
import Pagination from "../../common/components/Pagination";
import { Link } from "react-router-dom";
import DeletePopup from "../../common/components/DeletePopup";
import { TbListDetails } from "react-icons/tb";
import { FaSearch } from "react-icons/fa";
const Expenses = () => {
  const {
    expenses,
    loading,
    error,
    totalItems,
    totalPages,
    handleDelete,
    size,
    page,
    setPage,
    isDeleting,
    handleDeletePopup,
    deletePopup,
    handleDeleteCancel,
    setSelected,
    setSelectedToDate,
    setType,
    setQuery,
    handleInputChange,
    startOfMonth,
    endOfMonth
  } = useExpense();
  const expenseType = [
    "BREAKFAST",
    "GENERAL",
    "TAXES",
    "SELF_EXPENSE",
    "SHARE",
    "STAFF_SALARY",
    "STAFF_BONUS",
    "FIXED_ACCESS",
    "FUND",
    "OTHER",
  ];
  return (
    <>
      <div className="flex justify-between items-center p-5">
        <h2 className="text-xl font-semibold text-[#C51114BD]">Expense List</h2>

        {/* Limit date inputs container width */}
        <div className="flex md:flex-col sm:flex-col lg:flex-row gap-4 md:items-start sm:items-start items-center">
          {/* Date inputs */}
          <div className="flex gap-2 w-[300px] ">
           
            <input
              type="date"
              defaultValue={startOfMonth}
              className="text-base flex-1 min-w-0 text-red-800 bg-white border-red-800 border md:py-1 sm:py-1 py-1.5 rounded-lg px-2 shadow-sm focus:ring-2 focus:ring-red-300"
              onChange={(e) => setSelected(e.target.value)}
              />
           
          
            <input
              type="date"
              defaultValue={endOfMonth}
              className="text-base flex-1 min-w-0 text-red-800 bg-white border-red-800 border md:py-1 sm:py-1 py-1.5 rounded-lg px-2 shadow-sm focus:ring-2 focus:ring-red-300"
              onChange={(e) => setSelectedToDate(e.target.value)}
              />
              
          </div>
          <div className="flex gap-2">
          {/* Select input */}
          <select
            onChange={(e) => setType(e.target.value)}
            className="w-[180px] rounded-lg p-2 md:py-1 sm:py-1 shadow-sm focus:ring-2 text-red-800 bg-white border-red-800 border focus:ring-red-300"
          >
            <option value="">Select Income Type</option>
            {expenseType?.map((item, i) => (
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

      <div className="overflow-x-auto max-w-full shadow-md rounded p-4 bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Date</th>
              <th className="p-3 ">Title</th>
              <th className="p-3 ">Type</th>
              <th className="p-3 ">Amount</th>
              <th className="p-3 ">Notes</th>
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
            ) : expenses?.length > 0 ? (
              <>
                {expenses?.map((expense, i) => (
                  <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                    <td className="p-4 ">{page * size + i + 1}</td>
                    <td className="p-4 ">{expense.date}</td>
                    <td className="p-4 ">{expense.title}</td>
                    <td className="p-4 ">{expense.type}</td>
                    <td className="p-4 ">{expense.amount}</td>
                    <td className="p-4 ">
                      {" "}
                      <div className="line-clamp-2 break-words">
                        {expense.notes}
                      </div>
                    </td>
                    <td className="p-4 ">
                      <div className="flex gap-4">
                        <Link
                          to={`/dashboard/balance_expenseDetail/${expense.id}`}
                          className="hover:scale-110 transition-transform duration-150"
                        >
                          <TbListDetails className="size-5 text-yellow-600" />
                        </Link>
                        <Link
                          to={`/dashboard/balance_expenseEdit/${expense.id}`}
                        >
                          <BiEdit className="size-5 text-blue-600" />
                        </Link>

                        <button type="button" onClick={handleDeletePopup}>
                          <BiTrash className="size-5 text-red-600" />
                        </button>
                        {deletePopup.isOpen && (
                          <DeletePopup
                            handleDelete={() => handleDelete(expense.id)}
                            handleDeleteCancel={handleDeleteCancel}
                            isDeleting={isDeleting}
                          />
                        )}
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
    </>
  );
};

export default Expenses;
