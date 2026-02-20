import React from 'react'
import useBalanceSheet from '../hooks/useBalanceSheet'

const NewBalanceSheet = () => {
    const {  selected,
    setSelected,
    startOfMonth,
    endOfMonth,
    setSelectedToDate} =useBalanceSheet();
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
      <div className="bg-white rounded-md shadow-md p-5">
        <h2 className="font-semibold text-xl border-b border-gray-600 pb-2">{startOfMonth} ~ {endOfMonth} Report</h2>
         <div className="py-3 flex justify-between">
            <div className="flex flex-col">
                <h2 className="font-semibold text-xl">Income</h2>
            </div>
            
         </div>
      </div>
      </div>
  )
}

export default NewBalanceSheet