import React from 'react'
import useExpenseUpdate from '../hooks/useExpenseUpdate'
import { FaEdit } from 'react-icons/fa';
import { FaSpinner } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
const ExpenseUpdate = () => {
    const {
    register,handleSubmit,
    errors,
    isSubmitting,
    handleUpdate,
     expenseType,
     currentExpense,
    }=useExpenseUpdate();
    // console.log("current expense",currentExpense)
  return (
    <div className=" py-10 px-5">
      <div className="flex items-center gap-2 font-semibold text-gray-600 text-xl "><Link to="/dashboard/balance_expenses" className='underline'>
        Expense List
      </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
       <h2 className="">
            Expense Update
          </h2></div>
         
          <div className="bg-white shadow-lg rounded-lg xl:w-2/3 lg:w-2/3 w-full my-5">
            <form action="" className="p-5 " onSubmit={handleSubmit(handleUpdate)}>
              <div className="flex gap-14 justify-start items-center">
                <label htmlFor="" className="">
                  Expense Date
                </label>
                <div className="flex flex-col">
                  <input
                    type="date"
                    //defaultValue={currentExpense?.date}
                    className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    {...register("date")}
                  />
                  {/*{errors.date && (
                    <span className="text-red-500">{errors.date.message}</span>
                  )}*/}
                </div>
              </div>
              <div className="flex gap-14 justify-start items-center py-5">
                <label htmlFor="" className="">
                  Expense Title
                </label>
                <div className="flex flex-col">
                  <input
                    type="text"
                    placeholder="Please Enter expense title"
                    //defaultValue={currentExpense?.title}
                    className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    {...register("title", {
                      //required: "Expense Title is required.",
                    })}
                  />
                  {/*{errors.title && (
                    <span className="text-red-500">{errors.title.message}</span>
                  )}*/}
                </div>
              </div>
              <div className="flex gap-14 justify-start items-center ">
                <label htmlFor="" className="">
                  Expense Type
                </label>
                <div className="flex flex-col">
                  <select
                  //defaultValue={currentExpense?.type}
                    className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("type",
                  {
                    //required: "Expense Type is required." 
                    
                  })}
                  >
                    <option value="">Select Expense Type</option>
                    {expenseType?.map((item, i) => (
                      <option key={i} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {/*{errors.type && (
                    <span className="text-red-500">{errors.type.message}</span>
                  )}*/}
                </div>
              </div>
              <div className="flex gap-24 justify-start items-center py-5">
                <label htmlFor="" className="">
                  Amount
                </label>
                <div className="flex flex-col">
                  <input
                  min={0}
                  step={1000}
                    type="number"
                    //defaultValue={currentExpense?.amount}
                    placeholder="Please Enter amount"
                    className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    {...register("amount", {value: 0,
                      //required: "Expense amount is required.",
                    })}
                    onKeyDown={(e) => {
                    if (e.key === "-" || e.key === "e") e.preventDefault();
                  }}
                  />
                  {/*{errors.amount && (
                    <span className="text-red-500">{errors.amount.message}</span>
                  )}*/}
                </div>
              </div>
              <div className="flex gap-28 justify-start items-center">
                <label htmlFor="" className="">
                  Notes
                </label>
                <div className="flex flex-col">
                  <textarea
                    type="text"
                    //defaultValue={currentExpense?.notes}
                    placeholder="Please Enter notes"
                    className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                    {...register("notes")}
                  />
                  {/* {errors.notes && 
                 <span className='text-red-500'>{errors.notes.message}</span>} */}
                </div>
              </div>
              <div className="flex gap-40 justify-start items-center py-5">
                <div className=""></div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    className="bg-white  px-4 py-1 border text-[#C39596] focus:ring-[#C39596] focus:border-[#C39596] border-[#C39596]-500 rounded-lg"
                     onClick={() => setActiveTab("expense")}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-regal-pink items-center text-white border px-5 py-1 rounded-lg inline-flex"
                  >
                    Update
                    {isSubmitting && (
                      <FaSpinner className="animate-spin ml-2  size-4" />
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
  )
}

export default ExpenseUpdate