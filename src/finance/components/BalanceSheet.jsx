import React from "react";
import useBalanceSheet from "../hooks/useBalanceSheet";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";
import { useState,useEffect } from "react";
const BalanceSheet = () => {
  const { balanceSheet, loading, monthYearList, selected, setSelectedToDate, setSelected ,today, startOfMonth,
    endOfMonth,} =
    useBalanceSheet();
 
  const [page, setPage] = useState(0); // 0-based
const size = 10;

const totalItems = balanceSheet?.dailyBalances?.length || 0;
const totalPages = Math.ceil(totalItems / size);

const currentItems = balanceSheet?.dailyBalances
  ? balanceSheet.dailyBalances.slice(page * size, (page + 1) * size)
  : [];

// Reset page if out of bounds
useEffect(() => {
  if (page >= totalPages) setPage(totalPages - 1 || 0);
}, [page, totalPages]);


  // console.log("balance sheet", balanceSheet);
  return (
    <div className="p-8 py-5">
      <div className="flex  justify-between py-5">
        <h2 className="font-semibold  text-[#C51114BD] text-xl">
          Balance Sheet
        </h2>
       
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <label htmlFor="" className="font-semibold text-base text-red-800">Start Date</label>
        <input type="date" defaultValue={startOfMonth}  className="xl:text-xl md:text-base w-full md:w-56 text-red-800 bg-white border-red-800  border rounded-lg px-2 py-1.5 shadow-sm focus:ring-2 focus:ring-red-300"
              onChange={(e) => setSelected(e.target.value)} />
          </div>
          <div className="flex flex-col">
          <label htmlFor="" className="font-semibold text-base text-red-800">End Date</label>
          <input type="date" defaultValue={endOfMonth}  className="xl:text-xl w-full md:text-base md:w-56 text-red-800 bg-white border-red-800  border rounded-lg px-2 py-1.5 shadow-sm focus:ring-2 focus:ring-red-300"
              onChange={(e) => setSelectedToDate(e.target.value)} />
            </div>
          </div>
      </div>
      <div className=" bg-regal-pink px-7 py-2 my-5 rounded-bl-4xl max-w-full rounded-tr-4xl">
        <div className="flex  gap-4">
          <h2 className="text-white text-base ">Period</h2>
          <h2 className="text-white text-base  font-semibold">
            {balanceSheet?.period}
          </h2>
        </div>
        <div className="flex  justify-between py-5">
        <div className="flex flex-col gap-4 ">
          <h2 className="text-white xl:text-xl lg:text-lg ">Total Income</h2>
          <h2 className="text-white xl:text-xl lg:text-base font-semibold">
            {balanceSheet?.totalIncome?.toLocaleString()} <span className="">MMK</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4 ">
          <h2 className="text-white xl:text-xl lg:text-lg ">Food Income</h2>
          <h2 className="text-white xl:text-xl lg:text-base font-semibold">
            {balanceSheet?.totalFoodIncome?.toLocaleString()} <span className="">MMK</span>
          </h2>
        </div>
         <div className="flex flex-col gap-4 ">
          <h2 className="text-white xl:text-xl lg:text-lg ">Service Income</h2>
          <h2 className="text-white xl:text-xl lg:text-base font-semibold">
            {balanceSheet?.totalServiceIncome?.toLocaleString()} <span className="">MMK</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-white xl:text-xl lg:text-lg ">Expenses</h2>
          <h2 className="text-white xl:text-xl lg:text-base font-semibold">
            {balanceSheet?.totalExpense?.toLocaleString()} <span className="">MMK</span>
          </h2>
        </div>
         <div className="flex flex-col gap-4">
          <h2 className="text-white xl:text-xl lg:text-lg ">Refund</h2>
          <h2 className="text-white xl:text-xl lg:text-base font-semibold">
            {balanceSheet?.totalRefund?.toLocaleString()} <span className="">MMK</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-white xl:text-xl lg:text-lg ">Profit</h2>
          <h2 className="text-white xl:text-xl lg:text-base font-semibold">
            {balanceSheet?.profit?.toLocaleString()} <span className="">MMK</span>
          </h2>
        </div>
        </div>
      </div>
      <div className="overflow-x-auto max-w-full shadow-md rounded p-4 bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85  text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Date</th>
              <th className="p-3 ">Incomes</th>
              <th className="p-3 ">Expenses</th>
              <th className="p-3 ">Refund</th>
              <th className="p-3 ">Profit</th>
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
            ) : balanceSheet?.dailyBalances?.length > 0 ? (
              <>
                {currentItems?.map((daily, i) => (
                  <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                    <td className="p-4 ">{page * size + i + 1}</td>
                    <td className="p-4 ">{daily?.date}</td>
                     <td className="p-4 ">{daily?.totalIncomes?.toLocaleString()}</td>
                    <td className="p-4 ">{daily?.totalExpenses?.toLocaleString()}</td>
                    <td className="p-4">{daily?.totalRefunds?.toLocaleString()}</td>
                     <td className="p-4 ">{daily?.dailyProfit?.toLocaleString()}</td>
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
      <Pagination
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={page}
        handlePageChange={setPage}
        size={size} />
    </div>
  );
};

export default BalanceSheet;
