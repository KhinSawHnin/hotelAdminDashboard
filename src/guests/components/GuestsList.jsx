
import  { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import GuestListTable from "./GuestListTable";
import NewCreateCustomer from "./NewCreateCustomer";
import { useGuestList } from "../hooks/UseGuestsList";
import { HiX } from "react-icons/hi";
// import guestGuestTable from "./guestGuestTable";
// import Customerregister from "./Customerregister";
const GuestsList = () => {
    
      const [activeTab, setActiveTab] = useState("guest");

       const {
          searchRef,
          clearSearchInput,
          searchInput,
         handleInputChange
        } = useGuestList();

  return (
    <div className="p-6 mt-6 w-full xl:p-4">
      <div className="flex justify-between  items-start  w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("guest")}
            className={`px-6 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif ${
              activeTab === "guest"
                ? "bg-[#C51114BD] text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Guests List
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif ${
              activeTab === "register"
                ? "bg-[#C51114BD] text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
           Guest Register 

          </button>
        </div>
        {activeTab === "guest"  && (
          <div className="flex justify-between items-start mb-4">
            <div /> {/* Placeholder for left side */}
            <div className="flex flex-col items-end gap-6">
              <div className="relative">
                
                <input
                  type="text"
                  placeholder="Search. . ."
                  className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
                  onChange={handleInputChange}
                  ref={searchRef}
                  value={searchInput}
                />

                  {searchInput ? (
                <div
                  className="absolute inset-y-0 end-0 flex items-center pe-3.5 cursor-pointer"
                  onClick={clearSearchInput}
                >
                  <HiX className="size-5 text-[#C51114BD] dark:text-stone-400" />
                </div>
              ) : (
                <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
              )}
                
              </div>
             <div>

             </div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "guest" && <GuestListTable/>}

        {activeTab === "register" && <NewCreateCustomer setActiveTab={setActiveTab} />}
      </div>
    </div>
  )
}

export default GuestsList