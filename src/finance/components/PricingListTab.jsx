import React, { useState } from 'react'
import PricingListTable from './PricingListTable';
import PricingRegister from './PricingRegister';

const PricingListTab = () => {
    
       const [activeTab, setActiveTab] = useState("priceList");
  return (
      <div className="p-6 mt-6 w-full">
      <div className="flex justify-between  items-start  w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("priceList")}
            className={`px-6 py-1.5 text-md font-medium transition-all rounded-s-lg shadow  ${
              activeTab === "priceList"
                ? "bg-regal-pink opacity-85 text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Pricing List
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow  ${
              activeTab === "register"
                ? "bg-regal-pink opacity-85 text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
            Pricing Register 

          </button>
        </div>
       
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "priceList" && <PricingListTable/>}

        {activeTab === "register" && <PricingRegister setActiveTab={setActiveTab} />}
      </div>
    </div>
  )
}

export default PricingListTab