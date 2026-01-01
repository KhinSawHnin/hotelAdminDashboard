import React from "react";
import useExpense from "../hooks/useExpense";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import { BiEdit, BiTrash } from "react-icons/bi";
import Pagination from "../../common/components/Pagination";
import { Link } from "react-router-dom";
import DeletePopup from "../../common/components/DeletePopup";
import { TbListDetails } from "react-icons/tb";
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
    handleDeleteCancel
  } = useExpense();

  return (
    <>
      <h2 className=" text-xl font-semibold text-[#C51114BD] p-5">
        Expense List
      </h2>
      <div className="overflow-x-auto max-w-full shadow-md rounded p-4 bg-white my-4">
        <table className="w-full text-sm table-fixed border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 ">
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
            ) : expenses?.length >0 ?(
                <>
                  {expenses?.map((expense, i)=>(
                    <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                      <td className="p-4 ">{page*size+i + 1}</td>
                      <td className="p-4 ">{expense.date}</td>
                      <td className="p-4 ">{expense.title}</td>
                      <td className="p-4 ">{expense.type}</td>
                      <td className="p-4 ">{expense.amount}</td>
                       <td className="p-4 "> <div className="line-clamp-2 break-words">
        {expense.notes}
      </div></td>
                       <td className="p-4 ">
                        <div className="flex gap-4">
                           <Link
                          to={`/dashboard/balance_expenseDetail/${expense.id}`}
                          className="hover:scale-110 transition-transform duration-150"
                        >
                          <TbListDetails className="size-5 text-yellow-600" />
                        </Link>
                        <Link to={`/dashboard/balance_expenseEdit/${expense.id}`}><BiEdit className="size-5 text-blue-600" /></Link>

                        <button type="button"  onClick={handleDeletePopup}><BiTrash className="size-5 text-red-600" /></button>
                                      {deletePopup.isOpen &&(
                          <DeletePopup handleDelete={()=>handleDelete(expense.id)}
                          handleDeleteCancel={handleDeleteCancel}
                          isDeleting={isDeleting}
                          />
                        )}
                        </div></td>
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
