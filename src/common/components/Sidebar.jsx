// // Sidebar.jsx
import React, { useEffect } from "react";
import login_form from "../../assets/login_form.png";
import { TbChartHistogram } from "react-icons/tb";
import { BsEnvelopePlus } from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import { MdOutlineBedroomParent, MdOutlineStickyNote2 } from "react-icons/md";
import { FaPeopleLine, FaPeopleRoof } from "react-icons/fa6";
import { TbReportMoney } from "react-icons/tb";
import { formatCreatedAt } from "../../utils/date";
import { PiMoneyLight, PiUserListLight } from "react-icons/pi";
import balanceSheet from "../../assets/balance_sheet.svg";
import expensesIcon from "../../assets/fly-money.svg";
import refundIcon from "../../assets/gridicons_refund.svg";
import payment from "../../assets/payment.png";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { HiBookOpen } from "react-icons/hi";
import { IoMdClose, IoMdListBox } from "react-icons/io";
import useToggleMenus from "../hooks/useToggleMenu";
import { useResponsive } from "../hooks/useResponsive";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoPersonOutline } from "react-icons/io5";

const Sidebar = () => {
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
      "/dashboard/new_balance_sheet",
      "/dashboard/balance_expenses",
      "/dashboard/balance_payment",
      "/dashboard/balance_refund",
      "/dashboard/pricing_list",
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

    //navlink

    return `inline-flex items-center gap-2 pl-3 py-2.5 px-2 md:py-3.5 lg:py-2.5 2xl:py-1.5 rounded-xl  md:px-4   transition-colors duration-200 ${
      isActive
        ? "bg-red-800 text-white"
        : "text-white  hover:bg-red-800 hover:text-white"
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
        <img
          src={balanceSheet}
          alt="Balance Sheet"
          className="w-5 h-5 inline mr-2 text-red-500"
        />
      ),
      name: "New Balance Sheet",
      path: "/dashboard/new_balance_sheet",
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
    {
      icon: <PiMoneyLight className="w-5 h-5 inline mr-2" />,
      name: "Pricing List",
      path: "/dashboard/pricing_list",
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
        className={`fixed lg:static top-0 left-0 h-screen flex flex-col bg-regal-pink 
    transition-transform duration-300 ease-in-out z-[100]
   xl:w-[16%] lg:w-[24%] xs:w-[55%] sm:w-[45%]
          ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
      >
        {/* Desktop profile */}

        <div className="hidden lg:flex items-center gap-4 pt-4 px-5 lg:pt-4">
          <img
            src={login_form}
            alt="Profile"
            className="w-14 h-14 rounded-full"
          />
          <div>
            <h2 className="text-white text-2xl lg:text-xl">Chan Myae</h2>
            <p className="text-white text-lg lg:text-base">Guest House</p>
          </div>
        </div>

        {/* Mobile/Tablet date */}
        {/* Close Button */}
        <div className="relative flex flex-col md:flex-row items-center justify-between px-5 py-4 lg:py-2  transition-all duration-500">
          {/* Left: Profile Image + Date (Mobile & Tablet) */}
          <div className="flex items-center gap-4 lg:hidden pt-3">
            {/* Profile Image */}
            <div className="relative">
              <img
                src={login_form}
                alt="Profile"
                className="size-12 rounded-full ring-4 ring-red-500/30 shadow-lg 
                   transform transition-transform duration-300 hover:scale-110"
              />
            </div>

            {/* Date - Only shows on mobile/tablet */}
            <div className="text-left">
              {/* <p className="text-xs text-white tracking-wider uppercase">
                Today
              </p> */}
              <h2 className="text-xs font-semibold text-white tracking-tight">
                {formatCreatedAt(Date.now())}
              </h2>
            </div>
          </div>

          {/* /* Center: Date for Desktop (optional clean look)  */}
          {/* <div className="hidden lg:block">
            <h2
              className="text-xl font-medium text-white/90 tracking-wider 
                   bg-white/5 px-6 py-2 rounded-full backdrop-blur-sm border border-white/10"
            >
              {formatCreatedAt(Date.now())}
            </h2>
          </div> */}

          {/* Right: Close Button (Mobile & Tablet only) */}
          <button
            onClick={closeMenuIcon}
            className="absolute top-0 right-1 lg:hidden 
               py-4 px-2 rounded-full  hover:ring-red-400 
               text-white transition-all duration-300 
               group"
            aria-label="Close menu"
          >
            <IoMdClose className="text-2xl group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col px-4 gap-4  overflow-auto z-80 xl:mt-6 2xl:mt-4 h-screen">
          <Link to="/dashboard" className={link("/dashboard")}>
            <TbChartHistogram className="w-6 h-6" />
            <span className="text-sm md:text-xl">Dashboard</span>
          </Link>

          {/* //reservation */}
          {authData?.response?.role !== "STAFF" && (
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
                <span className="text-sm md:text-xl xl:text-lg">
                  Reservation
                </span>
                <span className="ml-auto">
                  {isOpen("reservation") ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>

              {/* Finance submenu */}
              {isOpen("reservation") && (
                <div className="flex flex-col  overflow-hidden ">
                  {reservationSubmenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`pl-6 py-2 text-sm text-white transition-colors flex items-center gap-2  ${
                        currentPath === item.path
                          ? " text-white"
                          : "text-white-700 hover:bg-red-800 hover:rounded-xl"
                      }`}
                    >
                      {item.icon}
                      <span className="text-sm md:text-xl 2xl:text-lg">
                        {item.name}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
          {authData?.response?.role !== "STAFF" && (
            <Link to="/dashboard/rooms" className={link("/dashboard/rooms")}>
              <MdOutlineBedroomParent className="w-6 h-6" />
              <span className="text-sm md:text-xl">Rooms</span>
            </Link>
          )}
          {/* guest */}
          {authData?.response?.role !== "STAFF" && (
            <div className="flex flex-col">
              {/* Finance main button */}
              <button
                onClick={() => toggleMenu("guest")} // use hook toggleMenu
                className={`${link("/dashboard/guests", {
                  matchPrefix: true,
                })} rounded-t-lg`}
              >
                <FaPeopleRoof className="w-6 h-6" />
                <span className="text-sm md:text-xl xl:text-lg">
                  Guests Info
                </span>
                <span className="ml-auto">
                  {isOpen("guest") ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>

              {/* Finance submenu */}
              {isOpen("guest") && (
                <div className="flex flex-col  overflow-hidden ">
                  {guestSubmenu.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`pl-6 py-2 text-sm transition-colors rounded-xl flex items-center gap-2  ${
                        currentPath === item.path
                          ? "text-white"
                          : "text-white hover:bg-red-800"
                      }`}
                    >
                      {item.icon}
                      <span className="text-sm md:text-lg">{item.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
          {/* Finance Dropdown */}
          {authData?.response?.role !== "STAFF" &&
            authData?.response?.role !== "RECEPTION" && (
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
                  <div className="flex flex-col  overflow-hidden ">
                    {financeSubmenu.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`pl-6 py-2 text-sm transition-colors flex items-center gap-2 rounded-xl ${
                          currentPath === item.path
                            ? "text-white"
                            : "text-white hover:bg-red-800"
                        }`}
                      >
                        <span className="text-white">{item.icon}</span>
                        <span className="text-sm md:text-xl">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          {authData?.response?.role !== "STAFF" &&
            authData?.response?.role !== "RECEPTION" && (
              <Link to="/dashboard/staff" className={link("/dashboard/staff")}>
                <PiUserListLight className="w-6 h-6" />
                <span className="text-sm md:text-xl">Staff</span>
              </Link>
            )}
        </div>

        {/* //for md  */}

        {/* <div className="mt-auto pb-6 flex flex-col items-center gap-2 lg:hidden">
          <IoPersonOutline className="w-6 h-6 text-amber-50" />
          <span className="text-lg text-white">
            {authData?.response?.email}
          </span>
        </div> */}
        {/* User info */}
      
      </div>
    </>
  );
};

export default Sidebar;
