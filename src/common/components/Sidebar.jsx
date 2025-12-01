// // Sidebar.jsx
import React, { useEffect, useState } from "react";
import login_form from "../../assets/login_form.png";
import { TbChartHistogram } from "react-icons/tb";
import { BsEnvelopePlus } from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import { MdOutlineBedroomParent, MdOutlineStickyNote2 } from "react-icons/md";
import { FaPeopleLine, FaPeopleRoof } from "react-icons/fa6";
import { TbReportMoney } from "react-icons/tb";
import { formatCreatedAt } from "../../utils/date";
import { IoLogOutOutline } from "react-icons/io5";
import { PiUserListLight } from "react-icons/pi";
import balanceSheet from "../../assets/balance_sheet.svg";
import expensesIcon from "../../assets/fly-money.svg";
import refundIcon from "../../assets/gridicons_refund.svg";
import payment from "../../assets/payment.svg";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { HiBookOpen } from "react-icons/hi";
import { IoMdClose, IoMdListBox } from "react-icons/io";
import useToggleMenus from "../hooks/useToggleMenu";
import { useResponsive } from "../hooks/useResponsive";
import { RxHamburgerMenu } from "react-icons/rx";

const Sidebar = ({ onClose }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const { toggleMenu, isOpen } = useToggleMenus();

  const { sidebarOpen, phoneToggleMenu, closeMenuIcon } = useResponsive();

  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  
  // useEffect(() => {
  //   resetMenus();
  // }, [location.pathname]);

  const link = (path) => {
    // Finance submenu paths
    const financePaths = [
      "/dashboard/balance_sheet",
      "/dashboard/balance_expenses",
      "/dashboard/balance_payment",
      "/dashboard/balance_refund",
    ];

    const isActive =
      path === "/dashboard/guests"
        ? currentPath === "/dashboard/guests" ||
          currentPath.startsWith("/dashboard/guests_register") ||
          currentPath.startsWith("/dashboard/guests_records") ||
          currentPath.startsWith("/dashboard/guests_edit") ||
          currentPath.startsWith("/dashboard/guests_detail")
        : path === "/dashboard/reservation"
        ? currentPath === "/dashboard/reservation" ||
          currentPath.startsWith("/dashboard/reservation_register") ||
          currentPath.startsWith("/dashboard/reservation_records") ||
          currentPath.startsWith("/dashboard/reservation_edit") ||
          currentPath.startsWith("/dashboard/reservation_detail")
        : path === "/dashboard/staff"
        ? currentPath === "/dashboard/staff" ||
          currentPath.startsWith("/dashboard/staff_edit") ||
          currentPath.startsWith("/dashboard/staff_detail")
        : path === "/dashboard/finance"
        ? financePaths.includes(currentPath)
        : path === "/dashboard/rooms"
        ? currentPath === "/dashboard/rooms" ||
          currentPath.startsWith("/dashboard/rooms-detail")
        : currentPath === path;

    return `inline-flex items-center gap-2 pl-3 py-1 sm:py-3 md:py-2 lg:py-1.5  md:px-4 rounded-lg shadow-lg transition-colors duration-200 ${
      isActive
        ? "bg-red-700 text-white"
        : "text-red-700 bg-white hover:bg-red-700 hover:text-white"
    }`;
  };

  useEffect(() => {
    if (currentPath.startsWith("/dashboard/balance_sheet")) {
      isOpen(true);
    }
  }, [currentPath]);

  const financeSubmenu = [
    {
      icon: (
        <img
          src={balanceSheet}
          alt="Balance Sheet"
          className="w-5 h-5 inline mr-2 text-red-500"
        />
      ),
      name: "Balance Sheet",
      path: "/dashboard/balance_sheet",
    },
    {
      icon: (
        <img src={expensesIcon} alt="Expenses" className="size-5 inline mr-2" />
      ),
      name: "Expenses",
      path: "/dashboard/balance_expenses",
    },
    {
      icon: <img src={payment} alt="Refund" className="w-5 h-5 inline mr-2" />,
      name: "Income",
      path: "/dashboard/balance_payment",
    },
    {
      icon: (
        <img src={refundIcon} alt="Refund" className="w-5 h-5 inline mr-2" />
      ),
      name: "Refund",
      path: "/dashboard/balance_refund",
    },
  ];
  //guest
  const guestSubmenu = [
    {
      icon: <FaPeopleLine className="size-5" />,
      name: "Guests Lists",
      path: "/dashboard/guests",
    },
    {
      icon: <MdOutlineStickyNote2 className="size-5" />,
      name: "Guests Records",
      path: "/dashboard/guests_records",
    },
  ];

  //reservation
  const reservationSubmenu = [
    {
      icon: <IoMdListBox className="size-5" />,
      name: "Reservation List",
      path: "/dashboard/reservation",
    },
    {
      icon: <HiBookOpen className="size-5" />,
      name: "Records",
      path: "/dashboard/reservation_records",
    },
  ];

  return (
    <>
      {/* Overlay click close */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={closeMenuIcon} />
      )}
      {/* Mobile Hamburger Button */}
      {!sidebarOpen && (
        <button
          onClick={phoneToggleMenu}
          className="fixed top-4 left-4 z-50 bg-red-700 text-white p-3 rounded-lg shadow-xl lg:hidden"
        >
          <RxHamburgerMenu className="w-6 h-6" />
        </button>
      )}
      
      <div
        className={`fixed lg:static z-70 top-0 left-0 h-screen lg:h-screen flex flex-col  
          w-[45%] sm:w-2/5 md:w-2/5 lg:w-1/6 xl:w-1/5
          transform transition-transform duration-300 ease-in-out
          bg-regal-pink font-serif 
          ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
       {/* Close Button */}
      <button
        onClick={closeMenuIcon}
        className="absolute top-4 right-4 text-primary hover:text-red-500 focus:outline-none lg:hidden"
      >
        <IoMdClose className="text-2xl" />
      </button>
        {/* Desktop profile */}
        {/* <div className="hidden lg:flex items-center gap-4 p-4 lg:pl-8">
          <img
            src={login_form}
            alt="Profile"
            className="w-14 sm:w-16 md:w-20 lg:w-20 3xl:w-24 rounded-full lg:ml-4"
          />
          <div className="flex flex-col">
            <h2 className="text-white text-2xl lg:text-xl">Chan Myae</h2>
            <p className="text-white text-xl lg:text-lg">Guest House</p>
          </div>
        </div> */}
         <div className="hidden lg:flex items-center gap-4 pt-4 lg:pl-12">
           <img src={login_form} alt="Profile" className="w-14 h-14 rounded-full" />
          <div>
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

          {/* //reservation */}
          <div className="flex flex-col">
            {/* Finance main button */}
            <button
              // onClick={handleReservationOpen}
              onClick={() => toggleMenu("reservation")} // use hook toggleMenu
              className={`${link("/dashboard/reservation", {
                matchPrefix: true,
              })} rounded-t-lg`}
            >
              <BsEnvelopePlus className="w-6 h-6" />
              <span className="text-sm md:text-xl xl:text-lg">Reservation</span>
              <span className="ml-auto">
                {isOpen("reservation") ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </button>

            {/* Finance submenu */}
            {isOpen("reservation") && (
              <div className="flex flex-col bg-white rounded-lg overflow-hidden ">
                {reservationSubmenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`pl-6 py-2 text-sm transition-colors flex items-center gap-2 border-b  ${
                      currentPath === item.path
                        ? "bg-gray-200 text-red-700"
                        : "text-red-700 hover:bg-red-100"
                    }`}
                  >
                    {item.icon}
                    <span className="text-lg">{item.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/dashboard/rooms" className={link("/dashboard/rooms")}>
            <MdOutlineBedroomParent className="w-6 h-6" />
            <span className="text-sm md:text-xl">Rooms</span>
          </Link>

          {/* guest */}
          <div className="flex flex-col">
            {/* Finance main button */}
            <button
              onClick={() => toggleMenu("guest")} // use hook toggleMenu
              className={`${link("/dashboard/guests", {
                matchPrefix: true,
              })} rounded-t-lg`}
            >
              <FaPeopleRoof className="w-6 h-6" />
              <span className="text-sm md:text-xl xl:text-lg">Guests Info</span>
              <span className="ml-auto">
                {isOpen("guest") ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </button>

            {/* Finance submenu */}
            {isOpen("guest") && (
              <div className="flex flex-col bg-white rounded-lg overflow-hidden ">
                {guestSubmenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`pl-6 py-2 text-sm transition-colors flex items-center gap-2 border-b  ${
                      currentPath === item.path
                        ? "bg-gray-200 text-red-700"
                        : "text-red-700 hover:bg-red-100"
                    }`}
                  >
                    {item.icon}
                    <span className="text-lg">{item.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Finance Dropdown */}
          {authData.response.role !== "STAFF" && (
            <div className="flex flex-col">
              {/* Finance main button */}

              <button
                onClick={() => toggleMenu("finance")}
                className={`${link("/dashboard/finance", {
                  matchPrefix: true,
                })} rounded-t-lg`}
              >
                <TbReportMoney className="w-6 h-6" />
                <span className="text-sm md:text-xl">Finance</span>
                <span className="ml-auto">
                  {isOpen("finance") ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>

              {/* Finance submenu */}
              {isOpen("finance") && (
                <div className="flex flex-col bg-white rounded-lg overflow-hidden ">
                  {financeSubmenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`pl-6 py-2 text-sm transition-colors flex items-center gap-2 border-b  ${
                        currentPath === item.path
                          ? "bg-gray-200 text-red-700"
                          : "text-red-700 hover:bg-red-100"
                      }`}
                    >
                      {item.icon}
                      <span className="text-lg">{item.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
          {authData.response.role !== "STAFF" && (
            <Link to="/dashboard/staff" className={link("/dashboard/staff")}>
              <PiUserListLight className="w-6 h-6" />
              <span className="text-sm md:text-xl">Staff</span>
            </Link>
          )}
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
// Sidebar.jsx
// import React from "react";
// import login_form from "../../assets/login_form.png";
// import { TbChartHistogram } from "react-icons/tb";
// import { BsEnvelopePlus } from "react-icons/bs";
// import { Link, useLocation } from "react-router-dom";
// import { MdOutlineBedroomParent } from "react-icons/md";
// import { FaPeopleRoof } from "react-icons/fa6";
// import { TbReportMoney } from "react-icons/tb";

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
//       </div>
//     </>
//   );
// };

// export default Sidebar;