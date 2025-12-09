import React from "react";
import useBalanceSheet from "../hooks/useBalanceSheet";
import { ImSpinner3 } from "react-icons/im";
import NotFoundData from "../../common/components/NotFoundData";
const BalanceSheet = () => {
  const { balanceSheet, loading, monthYearList, selected, setSelected } =
    useBalanceSheet();
  console.log("balance sheet", balanceSheet);
  return (
    <div className="p-5 ">
      <div className="flex font-serif justify-between py-5">
        <h2 className="font-semibold  text-[#C51114BD] text-xl">
          Balance Sheet
        </h2>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          name=""
          id=""
          className='className="text-xl bg-red-500 text-white border rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"'
        >
          {monthYearList.map((item, i) => (
            <option value={item.value} key={i} className="bg-gray-500">
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex  justify-between bg-regal-pink px-7 py-7 my-5 rounded-bl-4xl rounded-tr-4xl">
        <div className="flex flex-col gap-4">
          <h2 className="text-white text-xl font-serif">Period</h2>
          <h2 className="text-white text-xl font-semibold">
            {balanceSheet?.period}
          </h2>
        </div>
        <div className="flex flex-col gap-4 ">
          <h2 className="text-white text-xl font-serif">Total Income</h2>
          <h2 className="text-white text-xl font-semibold">
            {balanceSheet?.totalIncome.toLocaleString()} <span className="font-serif">MMK</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-white text-xl font-serif">Total Expenses</h2>
          <h2 className="text-white text-xl font-semibold">
            {balanceSheet?.totalExpense.toLocaleString()} <span className="font-serif">MMK</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-white text-xl font-serif">Net Profit</h2>
          <h2 className="text-white text-xl font-semibold">
            {balanceSheet?.profit.toLocaleString()} <span className="font-serif">MMK</span>
          </h2>
        </div>
      </div>
      <div className="overflow-x-auto shadow-md rounded p-4 bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD]  text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 ">No.</th>
              <th className="p-3 ">Date</th>
              <th className="p-3 ">Incomes</th>
              <th className="p-3 ">Expenses</th>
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
                {balanceSheet?.dailyBalances?.map((daily, i) => (
                  <tr key={i} className="hover:bg-gray-100 h-[50px] text-black">
                    <td className="p-4 font-serif">{i + 1}</td>
                    <td className="p-4 font-serif">{daily?.date}</td>
                     <td className="p-4 font-serif">{daily?.totalIncomes.toLocaleString()}</td>
                     <td className="p-4 font-serif">{daily?.totalExpenses.toLocaleString()}</td>
                     <td className="p-4 font-serif">{daily?.dailyProfit.toLocaleString()}</td>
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
    </div>
  );
};

export default BalanceSheet;
