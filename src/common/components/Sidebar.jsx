// Sidebar.jsx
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

    return `inline-flex items-center gap-2 pl-3 py-1 sm:py-3 md:py-2 lg:py-1.5 md:px-4 rounded-lg shadow-lg transition-colors duration-200 ${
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
      {/* Close Button */}
      <button
        onClick={closeMenuIcon}
        className="absolute top-4 right-4 text-primary hover:text-red-500 focus:outline-none"
      >
        <IoMdClose className="text-2xl" />
      </button>

      <div
        className={`fixed lg:static z-70 top-0 left-0 h-screen lg:h-screen flex flex-col  
          w-[45%] sm:w-2/5 md:w-2/5 lg:w-1/6 xl:w-1/5
          transform transition-transform duration-300 ease-in-out
          bg-regal-pink font-serif 
          ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        {/* Mobile menu toggle icon */}
        <div className="lg:hidden">
             {/* Toggle Button for mobile */}
        <button
          onClick={phoneToggleMenu} // Toggle the sidebar on mobile
          className="lg:hidden px-6 py-4 text-white"
        >
          {sidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        </button>
        </div>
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
// import React, { useEffect } from "react";
// import login_form from "../../assets/login_form.png";
// import { TbChartHistogram } from "react-icons/tb";
// import { BsEnvelopePlus } from "react-icons/bs";
// import { Link, useLocation } from "react-router-dom";
// import { MdOutlineBedroomParent, MdOutlineStickyNote2 } from "react-icons/md";
// import { FaPeopleLine, FaPeopleRoof } from "react-icons/fa6";
// import { TbReportMoney } from "react-icons/tb";
// import { formatCreatedAt } from "../../utils/date";
// import { IoLogOutOutline } from "react-icons/io5";
// import { PiUserListLight } from "react-icons/pi";
// import balanceSheet from "../../assets/balance_sheet.svg";
// import expensesIcon from "../../assets/fly-money.svg";
// import refundIcon from "../../assets/gridicons_refund.svg";
// import payment from "../../assets/payment.svg";
// import { FaAngleDown, FaAngleUp } from "react-icons/fa";
// import { HiBookOpen } from "react-icons/hi";
// import { IoMdClose, IoMdListBox } from "react-icons/io";
// import useToggleMenus from "../hooks/useToggleMenu";
// import { useResponsive } from "../hooks/useResponsive";
// import { RxHamburgerMenu } from "react-icons/rx";

// const Sidebar = () => {
//   const location = useLocation();
//   const currentPath = location.pathname;
//   const { toggleMenu, isOpen } = useToggleMenus();
//   const { sidebarOpen, toggleSidebar, closeSidebar } = useResponsive();

//   const authData = JSON.parse(localStorage.getItem("authData") || "{}");

//   // Auto-open Finance submenu if on a finance-related page
//   useEffect(() => {
//     if (
//       currentPath.startsWith("/dashboard/balance_") ||
//       currentPath === "/dashboard/finance"
//     ) {
//       toggleMenu("finance", true);
//     }
//     if (currentPath.startsWith("/dashboard/reservation")) {
//       toggleMenu("reservation", true);
//     }
//     if (currentPath.startsWith("/dashboard/guests")) {
//       toggleMenu("guest", true);
//     }
//   }, [currentPath, toggleMenu]);

//   // Reusable active link class
//   const link = (path, options = {}) => {
//     const { matchPrefix } = options;

//     const financePaths = [
//       "/dashboard/balance_sheet",
//       "/dashboard/balance_expenses",
//       "/dashboard/balance_payment",
//       "/dashboard/balance_refund",
//     ];

//     const isActive =
//       path === "/dashboard/guests"
//         ? currentPath.startsWith("/dashboard/guests")
//         : path === "/dashboard/reservation"
//         ? currentPath.startsWith("/dashboard/reservation")
//         : path === "/dashboard/staff"
//         ? currentPath.startsWith("/dashboard/staff")
//         : path === "/dashboard/rooms"
//         ? currentPath.startsWith("/dashboard/rooms")
//         : path === "/dashboard/finance"
//         ? financePaths.includes(currentPath)
//         : matchPrefix
//         ? currentPath.startsWith(path)
//         : currentPath === path;

//     return `inline-flex items-center w-full gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
//       isActive
//         ? "bg-red-700 text-white shadow-md"
//         : "text-red-700 bg-white hover:bg-red-700 hover:text-white"
//     }`;
//   };

//   const financeSubmenu = [
//     { icon: <img src={balanceSheet} alt="" className="w-5 h-5" />, name: "Balance Sheet", path: "/dashboard/balance_sheet" },
//     { icon: <img src={expensesIcon} alt="" className="w-5 h-5" />, name: "Expenses", path: "/dashboard/balance_expenses" },
//     { icon: <img src={payment} alt="" className="w-5 h-5" />, name: "Income", path: "/dashboard/balance_payment" },
//     { icon: <img src={refundIcon} alt="" className="w-5 h-5" />, name: "Refund", path: "/dashboard/balance_refund" },
//   ];

//   const guestSubmenu = [
//     { icon: <FaPeopleLine className="w-5 h-5" />, name: "Guests Lists", path: "/dashboard/guests" },
//     { icon: <MdOutlineStickyNote2 className="w-5 h-5" />, name: "Guests Records", path: "/dashboard/guests_records" },
//   ];

//   const reservationSubmenu = [
//     { icon: <IoMdListBox className="w-5 h-5" />, name: "Reservation List", path: "/dashboard/reservation" },
//     { icon: <HiBookOpen className="w-5 h-5" />, name: "Records", path: "/dashboard/reservation_records" },
//   ];

//   return (
//     <>
//       {/* Mobile Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={closeSidebar}
//         />
//       )}

//       {/* Sidebar */}
//       <aside
//         className={`fixed top-0 left-0 h-full w-72 sm:w-80 lg:w-64 xl:w-72 bg-regal-pink text-white z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* Close Button (Mobile Only) */}
//         <button
//           onClick={closeSidebar}
//           className="absolute top-5 right-4 text-white hover:text-red-300 lg:hidden z-10"
//         >
//           <IoMdClose className="w-7 h-7" />
//         </button>

//         {/* Logo / Profile - Desktop */}
//         <div className="hidden lg:flex items-center gap-4 p-6 border-b border-red-800">
//           <img src={login_form} alt="Profile" className="w-16 h-16 rounded-full" />
//           <div>
//             <h2 className="text-xl font-bold">Chan Myae</h2>
//             <p className="text-sm opacity-90">Guest House</p>
//           </div>
//         </div>

//         {/* Mobile Header */}
//         <div className="lg:hidden p-6 text-center border-b border-red-800">
//           <h2 className="text-xl font-bold">Chan Myae Guest House</h2>
//           <p className="text-sm mt-1">{formatCreatedAt(Date.now())}</p>
//         </div>

//         {/* Navigation Links */}
//         <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
//           <Link to="/dashboard" className={link("/dashboard")}>
//             <TbChartHistogram className="w-6 h-6" />
//             <span>Dashboard</span>
//           </Link>

//           {/* Reservation Dropdown */}
//           <div className="space-y-1">
//             <button
//               onClick={() => toggleMenu("reservation")}
//               className={link("/dashboard/reservation", { matchPrefix: true })}
//             >
//               <BsEnvelopePlus className="w-6 h-6" />
//               <span>Reservation</span>
//               {isOpen("reservation") ? <FaAngleUp className="ml-auto" /> : <FaAngleDown className="ml-auto" />}
//             </button>

//             {isOpen("reservation") && (
//               <div className="ml-4 space-y-1 bg-white/10 rounded-lg overflow-hidden">
//                 {reservationSubmenu.map((item) => (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className={`flex items-center gap-3 px-4 py-2.5 text-sm rounded-md transition ${
//                       currentPath.startsWith(item.path)
//                         ? "bg-red-600 text-white"
//                         : "text-red-100 hover:bg-white/20"
//                     }`}
//                   >
//                     {item.icon}
//                     <span>{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           <Link to="/dashboard/rooms" className={link("/dashboard/rooms")}>
//             <MdOutlineBedroomParent className="w-6 h-6" />
//             <span>Rooms</span>
//           </Link>

//           {/* Guests Dropdown */}
//           <div className="space-y-1">
//             <button
//               onClick={() => toggleMenu("guest")}
//               className={link("/dashboard/guests", { matchPrefix: true })}
//             >
//               <FaPeopleRoof className="w-6 h-6" />
//               <span>Guests Info</span>
//               {isOpen("guest") ? <FaAngleUp className="ml-auto" /> : <FaAngleDown className="ml-auto" />}
//             </button>

//             {isOpen("guest") && (
//               <div className="ml-4 space-y-1 bg-white/10 rounded-lg">
//                 {guestSubmenu.map((item) => (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className={`flex items-center gap-3 px-4 py-2.5 text-sm rounded-md transition ${
//                       currentPath.startsWith(item.path)
//                         ? "bg-red-600 text-white"
//                         : "text-red-100 hover:bg-white/20"
//                     }`}
//                   >
//                     {item.icon}
//                     <span>{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Finance & Staff - Admin Only */}
//           {authData?.response?.role !== "STAFF" && (
//             <>
//               <div className="space-y-1">
//                 <button
//                   onClick={() => toggleMenu("finance")}
//                   className={link("/dashboard/finance", { matchPrefix: true })}
//                 >
//                   <TbReportMoney className="w-6 h-6" />
//                   <span>Finance</span>
//                   {isOpen("finance") ? <FaAngleUp className="ml-auto" /> : <FaAngleDown className="ml-auto" />}
//                 </button>

//                 {isOpen("finance") && (
//                   <div className="ml-4 space-y-1 bg-white/10 rounded-lg">
//                     {financeSubmenu.map((item) => (
//                       <Link
//                         key={item.path}
//                         to={item.path}
//                         className={`flex items-center gap-3 px-4 py-2.5 text-sm rounded-md transition ${
//                           currentPath === item.path
//                             ? "bg-red-600 text-white"
//                             : "text-red-100 hover:bg-white/20"
//                         }`}
//                       >
//                         {item.icon}
//                         <span>{item.name}</span>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               <Link to="/dashboard/staff" className={link("/dashboard/staff")}>
//                 <PiUserListLight className="w-6 h-6" />
//                 <span>Staff</span>
//               </Link>
//             </>
//           )}
//         </nav>

//         {/* Logout - Mobile Only */}
//         <div className="p-4 border-t border-red-800 lg:hidden">
//           <button className="flex items-center gap-3 w-full py-3 text-red-200 hover:text-white">
//             <IoLogOutOutline className="w-6 h-6" />
//             <span>Logout</span>
//           </button>
//         </div>
//       </aside>

//       {/* Hamburger Menu Button (Visible only on mobile) */}
//       {!sidebarOpen && (
//         <button
//           onClick={toggleSidebar}
//           className="fixed top-4 left-4 z-50 bg-red-700 text-white p-3 rounded-lg shadow-lg lg:hidden"
//         >
//           <RxHamburgerMenu className="w-6 h-6" />
//         </button>
//       )}
//     </>
//   );
// };

// export default Sidebar;