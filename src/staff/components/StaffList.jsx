import React, { useState } from "react";
import StaffListTable from "./StaffListTable";
import { FaSearch } from "react-icons/fa";
import NewCreateStaff from "./NewCreateStaff";
import { useStaffList } from "../hooks/useStaffList";
import { BiX } from "react-icons/bi";

const StaffList = () => {
  const [activeTab, setActiveTab] = useState("staff");
const {handleStaffSearch,
     clearSearch,
      params, 
      searchRef }=useStaffList();

  return (

//     <div className="p-6 mt-6 w-full">
//   <div className="flex flex-col lg:flex-row justify-between items-start w-full gap-4">

//     {/* Tabs */}
//     <div className="flex flex-wrap">
//       <button
//         onClick={() => setActiveTab("staff")}
//         className={`px-6 py-2 text-md font-medium transition-all rounded-l-lg font-serif ${
//           activeTab === "staff"
//             ? "bg-[#C51114BD] text-white shadow-lg"
//             : "bg-white text-[#b33e3e] shadow"
//         }`}
//       >
//         Staff List
//       </button>

//       <button
//         onClick={() => setActiveTab("register")}
//         className={`px-6 py-2 text-md font-medium transition-all rounded-r-lg font-serif ${
//           activeTab === "register"
//             ? "bg-[#C51114BD] text-white shadow-lg"
//             : "bg-white text-[#b33e3e] shadow"
//         }`}
//       >
//         Staff Register
//       </button>
//     </div>

//     {/* Search Bar (Only for staff tab) */}
//     {activeTab === "staff" && (
//       <div className="flex w-full lg:w-auto justify-end">
//         <div className="relative w-full max-w-[240px]">
//           <input
//             onChange={handleStaffSearch}
//             ref={searchRef}
//             type="text"
//             placeholder="Search..."
//             className="border-b w-full px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
//           />
//           {params.get("query") ? (
//             <span
//               onClick={clearSearch}
//               className="absolute right-1 top-1 cursor-pointer"
//             >
//               <BiX className="size-5 text-red-500" />
//             </span>
//           ) : (
//             <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
//           )}
//         </div>
//       </div>
//     )}
//   </div>

//   {/* Table */}
//   <div className="py-4">
//     {activeTab === "staff" && <StaffListTable />}
//     {activeTab === "register" && <NewCreateStaff setActiveTab={setActiveTab} />}
//   </div>
// </div>
    <div className="p-6 mt-6 w-full">
      <div className="flex justify-between  items-start  w-full">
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
           Staff Register
          </button>
        </div>
        {activeTab === "staff"  && (
          <div className="flex justify-between items-start  mb-4 lg:mb-0 ">
            <div /> {/* Placeholder for left side */}
            <div className="flex flex-col items-end  gap-6 lg:mb-0 ">
              <div className="relative">
                <input
                  onChange={handleStaffSearch}
                  ref={searchRef}
                  type="text"
                  placeholder="Search. . ."
                  className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
                />
                {params.get("query") ? (
                  <span
                    onClick={clearSearch}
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
        {activeTab === "staff" && <StaffListTable />}
     {activeTab === "register" && <NewCreateStaff setActiveTab={setActiveTab} />}
      </div>
    </div>

  );
};

export default StaffList;
