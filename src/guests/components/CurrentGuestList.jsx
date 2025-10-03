import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import CurrentGuestTable from "./CurrentGuestTable";
import CustomerRecords from "./CustomerRecords";

const GuestManager = () => {
  const [activeTab, setActiveTab] = useState("current");

  return (
    <div className="p-6 mt-6 w-full">
      <div className="flex justify-between items-start mb-6 w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("current")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif ${
              activeTab === "current"
                ? "bg-[#C51114BD] text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Current Customers
          </button>
          <button
            onClick={() => setActiveTab("records")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif ${
              activeTab === "records"
                ? "bg-[#C51114BD] text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
            Customer Records
          </button>
        </div>
        {(activeTab === "current" || activeTab === "records") && (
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
              {activeTab === "current" && (
                <NavLink
                  to="/dashboard/guests_create"
                  className={({ isActive }) =>
                    isActive
                      ? "text-white bg-red-700"
                      : "text-[#C39596] text-base font-semibold underline font-serif"
                  }
                >
                  Make a New Guest Here!
                </NavLink>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "current" && <CurrentGuestTable />}

        {activeTab === "records" && <CustomerRecords />}
      </div>
    </div>
  );
};

export default GuestManager;
