import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { BiX } from "react-icons/bi";

import CurrentGuestTable from "./CurrentGuestTable";
import CustomerRecords from "./CustomerRecords";

import { useCurrentGuestList } from "../hooks/useCurrentGuestList";
import { useRecordGuestList } from "../hooks/useRecordGuestList";

const GuestManager = () => {
  const [activeTab, setActiveTab] = useState("current");

  const {
    currentGuestData,
    loading: loadingCurrent,
    page: pageCurrent,
    setPage: setPageCurrent,
    size: sizeCurrent,
    setSize: setSizeCurrent,
     totalItemsCurrent,
    totalPagesCurrent,
    searchRef,
    params: paramsCurrent,
    handleInputChange: handleCurrentInputChange,
    clearSearchInput: clearCurrentSearch,
  } = useCurrentGuestList();

  // Records
  const {
    recordGuestData,
    loading: loadingRecords,
    page: pageRecords,
    setPage: setPageRecords,
    size: sizeRecords,
    setSize: setSizeRecords,
     totalItemsRecords, 
    totalPagesRecords,
    searchRecordRef,
    params: paramsRecords,
    handleInputChange: handleRecordsInputChange,
    clearSearchInput: clearRecordsSearch,
  } = useRecordGuestList();

  return (
    <div className="p-6 mt-6 w-full">
      {/* Tabs  */}
      <div className="flex justify-between  items-start  w-full">
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("current")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow ${
              activeTab === "current"
                ? "bg-regal-pink opacity-85 text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md"
            }`}
          >
            Current Guest Records
          </button>
          <button
            onClick={() => setActiveTab("records")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow ${
              activeTab === "records"
                ? "bg-regal-pink opacity-85 text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md"
            }`}
          >
            Guest Records History
          </button>
        </div>

        {/* Search Input */}
        {activeTab === "current" && (
          <div className="flex flex-col items-end gap-6">
            <div className="relative">
              <input
                onChange={handleCurrentInputChange}
                ref={searchRef}
                type="text"
                placeholder="Search..."
                className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
              />
              {paramsCurrent.get("query") ? (
                <span
                  onClick={clearCurrentSearch}
                  className="absolute right-1 top-1 cursor-pointer"
                >
                  <BiX className="size-5 text-red-500" />
                </span>
              ) : (
                <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
              )}
            </div>
          </div>
        )}

        {activeTab === "records" && (
          <div className="flex flex-col items-end gap-6">
            <div className="relative">
              <input
                onChange={handleRecordsInputChange}
                ref={searchRecordRef}
                type="text"
                placeholder="Search..."
                className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
              />
              {paramsRecords.get("query") ? (
                <span
                  onClick={clearRecordsSearch}
                  className="absolute right-1 top-1 cursor-pointer"
                >
                  <BiX className="size-5 text-red-500" />
                </span>
              ) : (
                <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tables*/}
      <div className="py-4 mt-6">
        {activeTab === "current" && (
          <CurrentGuestTable
            currentGuestData={currentGuestData}
            loading={loadingCurrent}
            page={pageCurrent}
            size={sizeCurrent}
            totalItems={totalItemsCurrent}
            totalPages={totalPagesCurrent}
            setPage={setPageCurrent}
            setSize={setSizeCurrent}
          />
        )}

        {activeTab === "records" && (
          <CustomerRecords
            data={recordGuestData}
            loading={loadingRecords}
            page={pageRecords}
            size={sizeRecords}
            totalItems={totalItemsRecords}
            totalPages={totalPagesRecords}
            setPage={setPageRecords}
            setSize={setSizeRecords}
          />
        )}
      </div>
    </div>
  );
};

export default GuestManager;
