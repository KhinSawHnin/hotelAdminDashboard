import React from 'react'
import useExpenseUpdate from '../hooks/useExpenseUpdate'
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
const ExpenseDetail = () => {
  const { currentExpense} = useExpenseUpdate();
  // console.log("date",currentExpense)
  return (
    <div className="px-8 py-5 ">
      <div className="flex items-center gap-2 font-semibold text-gray-600 text-xl "><Link to="/dashboard/balance_expenses" className='underline'>
        Expense List
      </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
       <h2 className="">
            Expense Detail
          </h2></div>
      <div className="space-y-4 mt-5 max-w-full bg-white shadow-2xl py-5 rounded-lg ">
         <div className="flex  justify-between gap-3 items-center">
              <h2 className="text-base  text-red-600 border-l-4 border-red-400 pl-2 ml-4">
               Expense Detail
          </h2>
          </div>
        <div className="flex flex-col text-lg gap-6 divide-gray-600 p-5">
          <div className="flex items-center gap-4">
            <h3 className="w-1/5">Expense Date</h3>
            <p className="font-semibold">{currentExpense?.date}</p>
          </div>
          <div className="flex items-center gap-4">
            <h3 className="w-1/5">Expense title</h3>
            <p className="font-semibold">{currentExpense?.title}</p>
          </div>
          <div className="flex items-center gap-4">
            <h3 className="w-1/5">Expense type</h3>
            <p className="font-semibold">{currentExpense?.type}</p>
          </div>
           <div className="flex items-center gap-4">
            <h3 className="w-1/5">Expense Amount</h3>
            <p className="font-semibold">{currentExpense?.amount}</p>
          </div>
          <div className="flex  items-center gap-4">
            <h3 className="w-1/5">Notes</h3>
            <p className="font-semibold">{currentExpense?.notes}</p>
          </div>
      </div>
      </div>
      </div>
  )
}

export default ExpenseDetail