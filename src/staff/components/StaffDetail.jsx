import React from "react";
import { useStaffDetail } from "../hooks/useStaffDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { IoToggle } from "react-icons/io5";
import { BsToggleOff, BsToggleOn } from "react-icons/bs";
import { HiOutlineKey } from "react-icons/hi2";
import ChangePasswordPopup from "./ChangePasswordPopup";
import image from "../../assets/images.png";
import nrc from "../../assets/nrc.png";

const StaffDetail = () => {
  const {
    currentStaff,
    handleToggleEnable,
    toggled,
    authData,
    handleChangePasswordPopup,
    handleChangePasswordCancel,
    changePasswordPopup,
    register,
    isSubmitting,
    errors,
    handleSubmit,
    handleChangePassword,
    toggleShowPassword,
    toggleShowNewPassword,
    showNewPassword,
    showConfirmPassword,
    toggleShowConfirmPassword,
    showPassword,
  } = useStaffDetail();

  // console.log("currentStaff is", currentStaff);

  return (
    <div className="p-6 w-full ">
      <div className="flex items-center gap-2 text-2xl font-medium  mb-6 ">
        <Link
          to="/dashboard/staff"
          className="text-2xl font-medium  hover:text-red-500 underline"
        >
          Staff Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 ">{currentStaff?.name || "None"}</span>
      </div>
      <div className="space-y-4 bg-white shadow-2xl py-5  rounded-lg ">
        {/* Top Info Section */}
        <div className="flex justify-between mb-6 divide-x divide-gray-600">
          {/* Staff Properties */}
          <div className="w-1/2 px-6">
            <h2 className="text-base   text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Staff Properties
            </h2>
            <div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 ">
                  <img
                    src={currentStaff?.photoUrl || image}
                    className="w-24 h-24 rounded-md object-cover border"
                    alt="Staff"
                  />
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Name</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.name || "None"}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">
                    Father Name
                  </span>
                  <span className="text-black text-lg ">
                    {currentStaff?.fatherName || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Email</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.email || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Phone</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.phoneNumber || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Position</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.position || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Role</span>
                  <span className="text-red-500 font-medium ">
                    {currentStaff?.role || "None"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/2 px-6">
            <div className="flex  justify-between gap-3 items-center">
              <h2 className="text-base   text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                Staff Properties
              </h2>
              {authData?.response?.role !== "STAFF" && (
                <>
                  <button
                    onClick={() => handleChangePasswordPopup(currentStaff.id)}
                    className="group flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600  hover:text-[#C39596]
                         rounded-lg transition-all duration-200 ease-in-out   cursor-pointer mb-4  pr-3 "
                  >
                    <HiOutlineKey className="w-5 h-5 transition-transform duration-200 group-hover:scale-110 " />
                    Change Password
                  </button>
                  {changePasswordPopup.isOpen && (
                    <ChangePasswordPopup
                      register={register}
                      errors={errors}
                      handleSubmit={handleSubmit}
                      handleChangePasswordCancel={handleChangePasswordCancel}
                      handleChangePassword={handleChangePassword}
                      toggleShowPassword={toggleShowPassword}
                      showPassword={showPassword}
                      toggleShowNewPassword={toggleShowNewPassword}
                      toggleShowConfirmPassword={toggleShowConfirmPassword}
                      showNewPassword={showNewPassword}
                      showConfirmPassword={showConfirmPassword}
                      isSubmitting={isSubmitting}
                    />
                  )}
                </>
              )}
            </div>
            <div>
              <div className="space-y-4">
              
                   <div className="flex items-center gap-4 mb-9">
                  <img
                    src={currentStaff?.nrcUrl || nrc}
                     className="w-60 h-16 rounded-md object-cover border"
                    alt="Staff"
                  />
                </div>
                <div className="flex justify-between py-2 ">
                  <span className="text-gray-700 font-medium ">
                    Date Of Birth
                  </span>
                  <span className="text-black text-lg ">
                    {currentStaff?.birthDate || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">
                    Joined Date
                  </span>
                  <span className="text-black text-lg ">
                    {currentStaff?.joinDate || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Address</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.address || "None"}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">NRC</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.nrc || "None"}
                  </span>
                </div>

                <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">Notes</span>
                  <span className="text-black text-lg ">
                    {currentStaff?.notes || "None"}
                  </span>
                </div>

                {/* <div className="flex justify-between py-2">
                  <span className="text-gray-700 font-medium ">
                    Enabled
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-white text-lg  ${
                      currentStaff.enabled ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {currentStaff.enabled ? "Yes" : "No"}
                  </span>
                </div> */}
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700 font-medium ">Status</span>

                  <button
                    onClick={handleToggleEnable}
                    className={`px-4 py-2 rounded  transition-colors duration-300 flex items-center gap-2
                      ${
                        toggled ? " text-green-700" : "bg-red-100 text-red-700"
                      }`}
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
