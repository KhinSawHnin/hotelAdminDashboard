// import React from "react";
// import login_form from "../../assets/login_form.png";
// import { TbChartHistogram } from "react-icons/tb";
// import { BsEnvelopePlus } from "react-icons/bs";
// import { Link, useLocation } from "react-router-dom";
// import { MdOutlineBedroomParent } from "react-icons/md";
// import { FaPeopleRoof } from "react-icons/fa6";
// import { TbReportMoney } from "react-icons/tb";
// import { formatCreatedAt } from "../../utils/date";
// import { IoLogOutOutline } from "react-icons/io5";
// import { IoPersonOutline } from "react-icons/io5";

// const Sidebar = ({ isOpen, onClose }) => {
//   const location = useLocation();
//   const currentPath = location.pathname;

//   //list
//   const link = (path) =>
//     `inline-flex items-center justify-start pl-3 py-3 md:py-4 md:px-4  rounded-lg shadow-lg gap-2 transition-colors duration-200  ${
//       currentPath === path
//         ? "bg-red-700 text-white "
//         : "text-red-700 bg-white hover:bg-red-700 hover:text-white focus:bg-red-700 focus:text-white "
//     }`;

//   return (
//     <>
//       {/* Overlay for mobile/tablet */}
//       {isOpen && (
//         <div className="fixed inset-0 z-30 lg:hidden" onClick={onClose} />
//       )}

//       {/* Sidebar width */}
//       <div
//         className={`
//           fixed lg:static  z-30 top-0 left-0 h-screen
//           w-[45%] sm:w-2/5 md:w-2/5 lg:w-[35%] xl:w-1/5
//           transform transition-transform duration-300 ease-in-out
//           bg-regal-pink font-serif
//           ${isOpen ? "translate-x-0" : "-translate-x-full"}
//           lg:translate-x-0
//         `}
//         onClick={onClose}
//       >
//         <div className="hidden lg:flex items-center gap-4 p-4 md:px-6 md:pt-0 lg:py-7 sm:pt-2 pb-0 3xl:gap-2 lg:pr-4 sm:ml-4 lg:ml-2 3xl:ml-0.5 2xl:ml-0">
//           <img
//             src={login_form}
//             alt="Profile"
//             className="w-14 sm:w-16 md:w-20 lg:w-24 3xl:w-24 rounded-full lg:ml-4"
//           />

//           <div className="flex flex-col items-start">
//             <h2 className="text-white lg:text-xl md:text-3xl 3xl:text-2xl xl:text-2lg text-lg">
//               Chan Myae
//             </h2>
//             <p className="text-white lg:text-base md:text-xl 3xl:text-xl">
//               Guest House
//             </p>
//           </div>
//         </div>

//         {/* Links */}
//         <div className="flex flex-col pl-6 pr-6 sm:pl-8 sm:pr-10 pt-6 md:pl-10 md:pr-16 py-7 gap-4 sm:gap-5 md:gap-6   lg:pt-4  sm:pt-4 md:pt-8 ">
//           <h2
//             className=" lg:hidden
//     text-base sm:text-lg md:text-xl
//     font-semibold
//     text-white
//     text-center sm:text-left
//   "
//           >
//             {formatCreatedAt(Date.now())}
//           </h2>

//           <Link to="/dashboard" className={link("/dashboard")}>
//             <TbChartHistogram className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="text-sm  md:text-xl lg:text-lg  pr-0.5 ">
//               Dashboard
//             </span>
//           </Link>
//           <Link
//             to="/dashboard/bookings"
//             className={link("/dashboard/bookings")}
//           >
//             <BsEnvelopePlus className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="text-sm md:text-xl">Bookings</span>
//           </Link>
//           <Link to="/dashboard/rooms" className={link("/dashboard/rooms")}>
//             <MdOutlineBedroomParent className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="text-sm md:text-xl">Rooms</span>
//           </Link>
//           <Link to="/dashboard/guests" className={link("/dashboard/guests")}>
//             <FaPeopleRoof className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="text-sm md:text-xl">Guests</span>
//           </Link>
//           <Link to="/dashboard/finance" className={link("/dashboard/finance")}>
//             <TbReportMoney className="w-5 h-5 md:w-6 md:h-6" />
//             <span className="text-sm md:text-xl">Finance</span>
//           </Link>
//         </div>
//         {/* //tablet an mobile */}
//         <div className="  bottom-44 item absolute lg:hidden mb-4 text-white text-base sm:text-lg md:text-xl ml-5 md:ml-9">
//           <IoLogOutOutline className="size-9 sm:w-7 sm:h-7 md:size-15" />
//           <span className="text-lg sm:text-sm md:text-2xl">Logout</span>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Sidebar;
// Sidebar.jsx
import React from "react";
import login_form from "../../assets/login_form.png";
import { TbChartHistogram } from "react-icons/tb";
import { BsEnvelopePlus } from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import { MdOutlineBedroomParent } from "react-icons/md";
import { FaPeopleRoof } from "react-icons/fa6";
import { TbReportMoney } from "react-icons/tb";
import { formatCreatedAt } from "../../utils/date";
import { IoLogOutOutline } from "react-icons/io5";
import { PiUserListLight } from "react-icons/pi";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const link = (path) => {
    const isActive =
      path === "/dashboard/guests"
        ? currentPath === "/dashboard/guests" ||
          currentPath === "/dashboard/guests_create"
        : path === "/dashboard/rooms"
        ? currentPath === "/dashboard/rooms" ||
          currentPath.startsWith("/dashboard/rooms-detail")
        : currentPath === path;

    return `inline-flex items-center gap-2 pl-3 py-2 sm:py-3 md:py-4 lg:py-2.5 md:px-4 rounded-lg shadow-lg transition-colors duration-200 ${
      isActive
        ? "bg-red-700 text-white"
        : "text-red-700 bg-white hover:bg-red-700 hover:text-white"
    }`;
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onClick={onClose} />
      )}

      <div
        className={`fixed lg:static z-50 top-0 left-0 h-screen lg:h-screen flex flex-col 
          w-[45%] sm:w-2/5 md:w-2/5 lg:w-1/6 xl:w-1/5
          transform transition-transform duration-300 ease-in-out
          bg-regal-pink font-serif lg:bg-green-500 xl:bg-blue-500
          ${isOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Desktop profile */}
        <div className="hidden lg:flex items-center gap-4 p-4 lg:pl-8">
          <img
            src={login_form}
            alt="Profile"
            className="w-14 sm:w-16 md:w-20 lg:w-20 3xl:w-24 rounded-full lg:ml-4"
          />
          <div className="flex flex-col">
            <h2 className="text-white text-2xl lg:text-xl">Chan Myae</h2>
            <p className="text-white text-xl lg:text-lg">Guest House</p>
          </div>
        </div>

        {/* Mobile/Tablet date */}
        <h2 className="lg:hidden text-center md:text-2xl md:mt-4 sm:my-3 sm:text-center md:mb-3 md:text-center  text-white font-semibold px-6 pt-4 sm:text-lg">
          {formatCreatedAt(Date.now())}
        </h2>

        {/* Links */}
        <div className="flex flex-col flex-1 gap-4 md:gap-5 lg:px-14  px-6 py-4 sm:px-14 overflow-auto z-80 ">
          <Link to="/dashboard" className={link("/dashboard")}>
            <TbChartHistogram className="w-6 h-6" />
            <span className="text-sm md:text-xl">Dashboard</span>
          </Link>
          <Link
            to="/dashboard/bookings"
            className={link("/dashboard/bookings")}
          >
            <BsEnvelopePlus className="w-6 h-6" />
            <span className="text-sm md:text-xl">Bookings</span>
          </Link>
          <Link to="/dashboard/rooms" className={link("/dashboard/rooms")}>
            <MdOutlineBedroomParent className="w-6 h-6" />
            <span className="text-sm md:text-xl">Rooms</span>
          </Link>
          <Link to="/dashboard/guests" className={link("/dashboard/guests")}>
            <FaPeopleRoof className="w-6 h-6" />
            <span className="text-sm md:text-xl">Guests</span>
          </Link>
          <Link to="/dashboard/balance_sheet" className={link("/dashboard/balance_sheet")}>
            <TbReportMoney className="w-6 h-6" />
            <span className="text-sm md:text-xl">Finance</span>
          </Link>
          <Link to="/dashboard/staff" className={link("/dashboard/staff")}>
            <PiUserListLight  className="w-6 h-6" />
            <span className="text-sm md:text-xl">Staff</span>
          </Link>
        </div>

        {/* Logout (mobile/tablet) */}
        <div className="flex flex-col items-center lg:hidden px-6 py-4 md:mb-4  border-t border-red-600">
          <IoLogOutOutline className="w-6 h-6 sm:w-7 sm:h-7 text-white md:size-9" />
          <span className="text-xs sm:text-sm md:text-base text-white">
            Logout
          </span>
        </div>
      </div>
    </>
  );
};

export default Sidebar;