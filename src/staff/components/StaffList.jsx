import React, { useState } from 'react'
import StaffListTable from './StaffListTable';
import { FaSearch } from "react-icons/fa";
import NewCreateStaff from './NewCreateStaff';

const StaffList = () => {
  
   const [activeTab, setActiveTab] = useState("staff");
   



  return (
    <div className="p-6 mt-6 w-full">
      <div className="flex justify-between items-start mb-6 w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("staff")}
            className={`px-6 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif ${
              activeTab === "staff"
                ? "bg-[#C51114BD] text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Staff List
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif ${
              activeTab === "register"
                ? "bg-[#C51114BD] text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
           Register Staff
          </button>
        </div>
        {activeTab === "staff"  && (
          <div className="flex justify-between items-start mb-4">
            <div /> {/* Placeholder for left side */}
            <div className="flex flex-col items-end gap-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search. . ."
                  className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
                />
                <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
              </div>
             <div>

             </div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "staff" && <StaffListTable/>}

        {activeTab === "register" && <NewCreateStaff setActiveTab={setActiveTab} />}
      </div>
    </div>
  );
};

export default StaffList