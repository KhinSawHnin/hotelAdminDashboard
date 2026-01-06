// Navbar.jsx
import React, { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa6";
import { IoPersonOutline, IoLogOutOutline } from "react-icons/io5";
import { formatCreatedAt } from "../../utils/date";
import { useLogout } from "../../auth/hooks/useLogout";

import { HiOutlineKey } from "react-icons/hi2";
import ChangePasswordPopup from "../../staff/components/ChangePasswordPopup";
import { useStaffDetail } from "../../staff/hooks/useStaffDetail";

const Navbar = ({ onMenuClick }) => {
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  // console.log("auth data",authData)

  const { handleLogout } = useLogout();
  const [showChangeBtn, setShowChangeBtn] = useState(false);

  const {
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
     dropdownRef
  } = useStaffDetail();
   useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target)
    ) {
      setShowChangeBtn(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


  return (
    <div className="bg-white  top-0 z-30 sticky p-4 border-b border-b-red-700  shadow-lg">
      <div className="flex justify-between items-center gap-4  md:gap-0 md:pr-3.5">
        {/* Mobile menu button */}
        <button
          className="lg:hidden text-red-700 text-2xl"
          onClick={onMenuClick}
        >
          {/* <FaBars className="w-6 h-6" /> */}
        </button>

        {/* Mobile profile image */}
        <div className="lg:hidden text-red-700 text-2xl">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center flex-col gap-2 cursor-pointer  hover:text-regal-pink"
          >
            <IoLogOutOutline className="w-6 h-6" />
            <span className="text-base">Logout</span>
          </button>
        </div>

        {/* Desktop / Laptop: Date + Email + Logout */}
        <div className="hidden lg:flex flex-1 justify-between items-center px-4">
          {/* Date */}
          <h2 className="text-red-600 text-lg font-semibold">
            {formatCreatedAt(Date.now())}
          </h2>

          {/* User info */}
          <div className="flex items-center gap-6 text-red-600">
            <div ref={dropdownRef} className="relative ">
              {/* Profile */}
              <div
                onClick={() => setShowChangeBtn((prev) => !prev)}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <IoPersonOutline className="w-6 h-6" />
                <span className="text-base">{authData?.response?.email}</span>
              </div>

              {/* Change Password Button (dropdown) */}
              {showChangeBtn && (
                <button
                  onClick={() => {
                    handleChangePasswordPopup();
                    setShowChangeBtn(false);
                  }}
                  className="absolute top-full mt-2 left-1/2 -translate-x-1/2
                 group flex items-center gap-2 px-4 py-2 text-sm font-semibold
                 text-red-600 hover:text-[#C39596] bg-white rounded-lg shadow-md
                 transition-all duration-200 ease-in-out cursor-pointer w-44"
                >
                  <HiOutlineKey className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-center leading-tight">
                    Change Password
                  </span>
                </button>
              )}

              {/* Change Password Popup */}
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
            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center flex-col gap-2 cursor-pointer  hover:rounded-lg hover:text-regal-pink"
            >
              <IoLogOutOutline className="w-6 h-6" />
              <span className="text-base">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
