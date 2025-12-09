

// Navbar.jsx
import React from "react";
import { FaBars } from "react-icons/fa6";
import { IoPersonOutline, IoLogOutOutline } from "react-icons/io5";
import { formatCreatedAt } from "../../utils/date";
import login_form from "../../assets/navbar_logo.png";
import { useLogout } from "../../auth/hooks/useLogout";


const Navbar = ({ onMenuClick }) => {
 const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  // console.log("auth data",authData)

  const { handleLogout}=useLogout();
  return (
  
<div className="bg-white font-serif top-0 z-30 sticky p-4 border-b border-b-regal-pink shadow-regal-pink shadow-lg">
  <div className="flex justify-between items-center gap-4 font-serif md:gap-0 md:pr-3.5">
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
          className="flex items-center flex-col gap-2 cursor-pointer hover:bg-regal-pink hover:p-1 hover:rounded-lg hover:text-white"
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
        <div className="flex flex-col items-center gap-2">
          <IoPersonOutline className="w-6 h-6" />
          <span className="text-base">{authData?.response?.email}</span>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center flex-col gap-2 cursor-pointer hover:bg-regal-pink hover:p-1 hover:rounded-lg hover:text-white"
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
