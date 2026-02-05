import React from "react";
import useExpense from "../hooks/useExpense";
import { FaSpinner } from "react-icons/fa";
const ExpenseRegister = ({ setActiveTab }) => {
  const { register, handleSubmit, errors, isSubmitting, onSubmit } = useExpense(
    () => setActiveTab("expense")
  );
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
    <div className=" py-5">
      <h2 className="font-semibold text-[#C51114BD] text-xl">
        Expense Register
      </h2>
      <div className="bg-white shadow-lg rounded-lg xl:w-2/3 lg:w-2/3 w-full my-5">
        <form action="" className="p-5 " onSubmit={handleSubmit(onSubmit)}>
          <div className="flex gap-14 justify-start items-center">
            <label htmlFor="" className="">
              Expense Date
            </label>
            <div className="flex flex-col">
              <input
                type="date"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("date", { required: "Expense Date is required." })}
              />
              {errors.date && (
                <span className="text-red-500">{errors.date.message}</span>
              )}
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
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("title", {
                  required: "Expense Title is required.",
                })}
              />
              {errors.title && (
                <span className="text-red-500">{errors.title.message}</span>
              )}
            </div>
          </div>
          <div className="flex gap-14 justify-start items-center ">
            <label htmlFor="" className="">
              Expense Type
            </label>
            <div className="flex flex-col">
              <select
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("type", { required: "Expense Type is required." })}
              >
                <option value="">Select Expense Type</option>
                {expenseType?.map((item, i) => (
                  <option key={i} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.type && (
                <span className="text-red-500">{errors.type.message}</span>
              )}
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
                placeholder="Please Enter amount"
                className="w-[200px] lg:w-[242px] md:w-[180px] border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                {...register("amount", {
                  required: "Expense amount is required.",value: 0, 
                })}
                onKeyDown={(e) => {
                    if (e.key === "-" || e.key === "e") e.preventDefault();
                  }}
              />
              {errors.amount && (
                <span className="text-red-500">{errors.amount.message}</span>
              )}
            </div>
          </div>
          <div className="flex gap-28 justify-start items-center">
            <label htmlFor="" className="">
              Notes
            </label>
            <div className="flex flex-col">
              <textarea
                type="text"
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
                Save
                {isSubmitting && (
                  <FaSpinner className="animate-spin ml-2  size-4" />
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseRegister;
