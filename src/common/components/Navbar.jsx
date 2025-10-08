// import React from "react";
// import { FaBars } from "react-icons/fa6";
// import { IoLogOutOutline } from "react-icons/io5";
// import { IoPersonOutline } from "react-icons/io5";
// import { formatCreatedAt } from "../../utils/date";
// import login_form from "../../assets/login_form.png";
// const Navbar = ({ onMenuClick }) => {
//   return (
//     <div className="bg-white z-30 font-serif top-0 sticky p-4 border-b border-b-regal-pink shadow-regal-pink shadow-lg ">
//       {/* Mobile menu icon */}
//       <div className="flex items-center justify-between flex-wrap gap-4 bg-regal-pink font-serif">
//         <button
//           className="lg:hidden text-red-700 text-2xl md:pl-4"
//           onClick={onMenuClick}
//         >
//           <FaBars className="md:size-7" />
//         </button>
//         <div className="flex items-center gap-4 p-4 md:px-6 md:pt-0 pt-0 lg:pt-8 sm:pt-2 pb-0  3xl:gap-2 3xl:mr-4 sm:ml-4 3xl:hidden 2xl:hidden lg:hidden ">
//           <img
//             src={login_form}
//             alt="Profile"
//             className="w-16 sm:w-14 md:w-20 lg:w-20 3xl:w-24 rounded-full"
//           />
          
//         </div>
//         </div>
//         <div className="flex justify-between px-3 ">
//         <h2 className="text-lg text-red-600 ">
//           {formatCreatedAt(Date.now())}
//         </h2>
//         <div className="flex gap-6">
//           <div className="flex flex-col items-center text-red-600">
//             <IoPersonOutline className="size-6" />
//             <span className="text-xs">khinsawhnin@gmail.com</span>
//           </div>
//           <div className="flex flex-col items-center text-red-600">
//             <IoLogOutOutline className="size-6" />
//             <span className="text-xs">Logout</span>
//           </div>
//         </div>
//       </div>
//      </div>
   
//   );
// };

// export default Navbar;

// Navbar.jsx
import React from "react";
import { FaBars } from "react-icons/fa6";
import { IoPersonOutline, IoLogOutOutline } from "react-icons/io5";
import { formatCreatedAt } from "../../utils/date";
import login_form from "../../assets/navbar_logo.png";
import { useDispatch } from "react-redux";
import { logout } from "../../stores/authSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = ({ onMenuClick }) => {
 const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  console.log("auth data",authData)
  const dispatch =useDispatch();
  const navigate=useNavigate();
  const handleLogout=async()=>{
    dispatch(logout());
    navigate("/");
    toast.success("Logout Successful!");
  }
  return (
    <div className="bg-white font-serif top-0 z-30 sticky p-4 border-b border-b-regal-pink shadow-regal-pink shadow-lg ">
      <div className="flex items-center justify-between flex-wrap gap-4  font-serif">
        {/* Mobile menu button */}
        <button
          className="lg:hidden text-red-700 text-2xl"
          onClick={onMenuClick}
        >
          <FaBars className="w-6 h-6" />
        </button>

        {/* Mobile profile image */}
        <div className="flex items-center gap-4 lg:hidden">
          <img
            src={login_form}
            alt="Profile"
            className="w-16  rounded-full"
          />
        </div>

        {/* Desktop / Laptop: Date + Email + Logout */}
        <div className="hidden lg:flex flex-1 justify-between items-center px-4">
          {/* Date */}
          <h2 className="text-red-600 text-lg font-semibold">
            {formatCreatedAt(Date.now())}
          </h2>

          {/* User info */}
          <div className="flex items-center gap-6 text-red-600">
            <div className="flex  flex-col items-center gap-2">
              <IoPersonOutline className="w-6 h-6" />
              <span className="text-base">{authData?.response?.email}</span>
            </div>

            {/* Logout */}
            <button type="button" onClick={handleLogout}className="flex items-center flex-col gap-2 cursor-pointer hover:bg-regal-pink hover:p-1 hover:rounded-lg hover:text-white">
              <IoLogOutOutline className="w-6 h-6" />
              <span className="text-base ">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
