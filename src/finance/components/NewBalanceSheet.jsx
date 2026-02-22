import React from 'react'
import useBalanceSheet from '../hooks/useBalanceSheet'

const NewBalanceSheet = () => {
    const {  selected,
      setSelected,
     
    selectToDate,
    startOfMonth,
    endOfMonth,
    setSelectedToDate, balanceSheet } = useBalanceSheet();
  console.log("balance sheet", balanceSheet)
  const totalExpenses = Object.values(balanceSheet?.expensesMap || {})
    .reduce((total, value) => total + Number(value), 0);
  //const total_income=balanceSheet?.totalIncome + balanceSheet?.kpayIncome + balanceSheet?.cashIncome
  //      + balanceSheet?.totalFoodIncome + balanceSheet?.totalServiceIncome + balanceSheet?.totalPaymentRefund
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
        <h2 className="font-semibold text-xl text-red-800 border-b text-center mb-3 border-gray-600 pb-2">{selected ? selected  :startOfMonth } ~ {selectToDate? selectToDate :endOfMonth} Report</h2>
        <div className="py-3 flex items-stretch border-b border-gray-300">
    
          {/* Left Section */}
          
    <div className="flex-1 pr-4 ">
      <h2 className="font-semibold text-xl text-center pb-2 border-b border-red-800  text-red-800">Income</h2>
            <div className="flex justify-between items-center mt-2">
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-lg">Total Income</h3>
                <h3 className="font-semibold text-lg">Kpay Income</h3>
                <h3 className="font-semibold text-lg">Cash Income</h3>
                <h3 className="font-semibold text-lg">Total Food Income</h3>
                <h3 className="font-semibold text-lg">Total Service Income</h3>
               
              </div>
         <div className="flex flex-col gap-4">
                <h3>{balanceSheet.totalIncome} MMK</h3>
                <h3>{balanceSheet.kpayIncome} MMK</h3>
                <h3>{balanceSheet.cashIncome} MMK</h3>
                <h3>{balanceSheet.totalFoodIncome} MMK</h3>
                <h3>{balanceSheet.totalServiceIncome} MMK</h3>
               
                </div>
      </div>
    </div>

    {/* Vertical Divider */}
    <div className="w-px bg-gray-400 mx-4"></div>

    {/* Right Section (Example Placeholder) */}
    <div className="flex-1 pl-4">
      <h2 className="font-semibold text-xl text-center pb-2 border-b border-red-800  text-red-800">Expenses</h2>
            <div className="flex justify-between items-center mt-2">
               <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-lg">Total payment Refund </h3>
               </div>
              {Object.keys(balanceSheet?.expensesMap || {}).map((key) => (
                <div  key={key} className="flex flex-col gap-4">
                <h3 className="font-semibold text-lg">
                  {key}
                  </h3>
                   
                  </div>
              ))}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className='font-semibold text-lg'>{balanceSheet.totalPaymentRefund} MMK</h3>
             {Object.values(balanceSheet?.expensesMap || {}).map((value) => (
                 <div  key={value} className="flex flex-col gap-4">
                 <h3 className="font-semibold text-lg">{value} MMK</h3>
                  
                 </div>
             ))}
                </div>
        
      </div>
    </div>

        </div>
            <div className="py-3 flex items-stretch border-b border-gray-300">
    
          {/* Left Section */}
          
    <div className="flex-1 pr-4 ">
      <div className="flex justify-between items-center mt-2 ">
        <h3 className="font-semibold text-2xl">Total Net Income</h3>
        <h3 className="text-base">{balanceSheet?.totalIncome} MMK</h3>
    </div>
          </div>
          <hr className="text-gray-500 rotate-90 w-24" />
          <div className="flex-1 pl-4 ">
             <div className="flex justify-between items-center mt-2">
            <h3 className="font-semibold text-2xl">Total Net Expense</h3>
          
              <h3 className="text-base">{ totalExpenses} MMK</h3>
             </div>
           </div>
        </div>
        <div className="flex items-center justify-center gap-4 py-4 border-b border-gray-300">
          <h3 className="font-semibold text-2xl">Total Net Profit</h3>
          <h3 className="text-2xl">{ balanceSheet?.totalIncome - totalExpenses} MMK</h3>
        </div>
        </div>
      
     
      </div>
  )
}

export default NewBalanceSheet