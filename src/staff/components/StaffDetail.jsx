import React from "react";
import { useStaffDetail } from "../hooks/useStaffDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { IoToggle } from "react-icons/io5";
import { BsToggleOff, BsToggleOn } from "react-icons/bs";

const StaffDetail = () => {
  const { currentStaff, handleToggleEnable, toggled } = useStaffDetail();

 

  return (
    <div className="p-6 w-full ">
      <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6 ">
        <Link
          to="/dashboard/staff"
          className="text-2xl font-medium font-serif hover:text-red-500 underline"
        >
          Staff Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 font-serif">
         {currentStaff?.name || "None"}
        </span>
      </div>
      <div className="space-y-4 bg-white shadow-2xl py-5  rounded-lg ">
        {/* Top Info Section */}
        <div className="flex justify-between mb-6 divide-x divide-gray-600">
          {/* Staff Properties */}
          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Staff Properties
            </h2>
            <div>
              <div className="space-y-4">
                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Name
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.name || "None"}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Father Name
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.fatherName || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Email
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.email || "None"}
                  </span>
                </div>

                  <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Phone
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.phoneNumber|| "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Position
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.position || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Role
                  </span>
                  <span className="text-red-500 font-medium font-serif">
                    {currentStaff?.role || "None"}
                  </span>
                </div>
               
              </div>
            </div>
          </div>

          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Staff Properties
            </h2>
            <div>
              <div className="space-y-4">
                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Date Of Birth
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.birthDate || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Joined Date
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.joinDate || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Address
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.address || "None"}
                  </span>
                </div>
                 <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    NRC
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.nrc || "None"}
                  </span>
                </div>

                  <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Notes
                  </span>
                  <span className="text-black text-lg font-serif">
                    {currentStaff?.notes || "None"}
                  </span>
                </div>

                {/* <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Enabled
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-white text-lg font-serif ${
                      currentStaff.enabled ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {currentStaff.enabled ? "Yes" : "No"}
                  </span>
                </div> */}
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700 font-medium font-serif">
                    Status
                  </span>

                  <button
                    onClick={handleToggleEnable}
                    className={`px-4 py-2 rounded font-serif transition-colors duration-300 flex items-center gap-2
                      ${toggled ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                  >
                    {toggled ? (
                      <BsToggleOn className="w-6 h-6" />
                    ) : (
                      <BsToggleOff className="w-6 h-6" />
                    )}
                    <span className="text-lg">
                      {toggled ? "Enabled" : "Disabled"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDetail;
