import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import CurrentGuestTable from "./CurrentGuestTable";
import CustomerRecords from "./CustomerRecords";
import { BiX } from "react-icons/bi";
import { useGuestRecords } from "../hooks/useGuestRecords";
import { useCurrentGuestList } from "../hooks/useCurrentGuestList";

const GuestManager = () => {
  const [activeTab, setActiveTab] = useState("current");
  const guestRecords = useGuestRecords();
  const currentGuestList = useCurrentGuestList();
  const { 
    handleInputChange,
    clearSearchInput,
    params,
    searchRef }  = activeTab === "current" ?currentGuestList :guestRecords;



  return (
    <div className="p-6 mt-6 w-full">
      <div className="flex justify-between  items-start  w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("current")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow  ${
              activeTab === "current"
                ? "bg-[#C51114BD] text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Current Guest Records
          </button>
          <button
            onClick={() => setActiveTab("records")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow  ${
              activeTab === "records"
                ? "bg-[#C51114BD] text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
           Guest Records History
          </button>
        </div>
        {(activeTab === "current" || activeTab === "records") && (
          <div className="flex justify-between items-start  mb-4 lg:mb-0 ">
            <div /> {/* Placeholder for left side */}
            <div className="flex flex-col items-end  gap-6 lg:mb-0 ">
              <div className="relative">
                <input
                  onChange={handleInputChange}
                  ref={searchRef}
                  type="text"
                  placeholder="Search. . ."
                  className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
                />
                {params.get("query") ? (
                  <span
                    onClick={clearSearchInput}
                    className="absolute right-1 top-1 cursor-pointer"
                  >
                    <BiX className="size-5 text-red-500 dark:text-stone-400" />
                  </span>
                ) : (
                  <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
                )}
              </div>
              <div></div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "current" && <CurrentGuestTable />}

        {activeTab === "records" && (
          <CustomerRecords setActiveTab={setActiveTab} />
        )}
      </div>
    </div>
  );
};

export default GuestManager;
