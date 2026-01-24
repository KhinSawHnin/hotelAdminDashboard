import React, { useState } from 'react'

import Expenses from './Expenses';
import ExpenseRegister from './ExpenseRegister';

const ExpenseTab = () => {
  
   const [activeTab, setActiveTab] = useState("expense");
   
  return (
    <div className="p-6 mt-6 w-full">
      <div className="flex justify-between  items-start  w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("expense")}
            className={`px-6 py-1.5 text-md font-medium transition-all rounded-s-lg shadow  ${
              activeTab === "expense"
                ? "bg-regal-pink opacity-85 text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Expense List
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow  ${
              activeTab === "register"
                ? "bg-regal-pink opacity-85 text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
           Expense Register 

          </button>
        </div>
       
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "expense" && <Expenses/>}

        {activeTab === "register" && <ExpenseRegister setActiveTab={setActiveTab} />}
      </div>
    </div>
  );
};

export default ExpenseTab