import React from "react";
import useExpense from "../hooks/useExpense";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import { BiEdit, BiTrash } from "react-icons/bi";
import Pagination from "../../common/components/Pagination";
import { Link } from "react-router-dom";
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
    isDeleting
  } = useExpense();

  return (
    <>
      <h2 className="font-serif text-xl font-semibold text-[#C51114BD] p-5">
        Expense List
      </h2>
      <div className="overflow-x-auto shadow-md rounded p-4 bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Date</th>
              <th className="p-3 font-serif">Title</th>
              <th className="p-3 font-serif">Type</th>
              <th className="p-3 font-serif">Amount</th>
              <th className="p-3 font-serif">Notes</th>
              <th className="p-3 font-serif">Action</th>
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
                    <td className="p-4 font-serif">{i + 1}</td>
                    <td className="p-4 font-serif">{expense.date}</td>
                    <td className="p-4 font-serif">{expense.title}</td>
                    <td className="p-4 font-serif">{expense.type}</td>
                    <td className="p-4 font-serif">{expense.amount}</td>
                    <td className="p-4 font-serif">{expense.notes}</td>
                    <td className="p-4 font-serif">
                      <div className="flex gap-4">
                        <Link to={`/dashboard/balance_expenseEdit/${expense.id}`}><BiEdit className="size-5 text-blue-600" /></Link>
                        <button type="button" onClick={()=>handleDelete(expense.id)}>
                          <div className="flex items-center gap-3">
                                      {isDeleting ? (
                                        <l-bouncy size="20" speed="1.75" color="red"></l-bouncy>
                                      ) : (
                                        <>
                                          <BiTrash className="size-5 text-red-600" />
                                        </>
                                      )}
                                    </div>
                          </button>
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
