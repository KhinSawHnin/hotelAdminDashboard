import React from "react";
import useDashboard from "../hooks/useDashboard";
import { IoIosPeople } from "react-icons/io";
import { TbReportMoney } from "react-icons/tb";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2";
import ChangeRoomPopup from "../../rooms/components/ChangeRoomPopup";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { changeRoomStatus } from "../../stores/roomSlice";
import { useState } from "react";
import { WiDayCloudy } from "react-icons/wi";
ChartJS.register(ArcElement, Tooltip, Legend);
import kpay from "../../assets/kpay.webp";
import { IoCloudyNightOutline } from "react-icons/io5";
import { BsCash } from "react-icons/bs";
import { MdOutlineBedroomParent } from "react-icons/md";
const Dashboard = () => {

  const { dashboardList, loading, data, options, selectedRoom, changeRoomPopup, roomPopup, changeRoomCancel } =
    useDashboard();
   console.log("selected room",selectedRoom?.id )
      console.log("selected room",  selectedRoom?.status)
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
   console.log("dashboard", authData);
  const floors = {
    fourth: "4th Floor",
    fifth: "5th Floor",
    seventh: "7th Floor",
    eighth: "8th Floor",
  };
  const occupied =
    dashboardList?.rooms?.bookingRooms +
    dashboardList?.rooms?.longStayRooms +
    dashboardList?.rooms?.normalStayRooms +
    dashboardList?.rooms?.sectionRooms +
    dashboardList?.rooms?.serviceRooms;

  return (
    <div className="m-5 xs:m-0 sm:m-5">
      <div
  className="flex sm:flex-col xs:flex-col xs:gap-6 sm:gap-10 xl:gap-4 lg:gap-4 md:flex-row 
  lg:flex-row  items-center my-5 xs:px-5 sm:px-0 mt-10"
 
>

        <div className="bg-red-700 py-2 md:flex lg:hidden xl:hidden sm:flex xs:flex rounded-lg items-center justify-center shadow-md hover:bg-red-400 text-white flex flex-col gap-4 lg:w-1/3 md:w-1/3  xl:w-1/4  sm:w-1/2 xs:w-full">
          <h2 className="font-semibold xl:text-2xl lg:text-lg md:text-lg xs:text-xl  sm:text-xl ">
            No. of Check-ins
          </h2>
          <div className="flex justify-center items-center gap-10">
            <IoIosPeople className="size-12 md:size-9 sm:size-10" />
            <h1 className="font-semibold text-2xl">
              {dashboardList?.noOfCheckins}
            </h1>
          </div>
          <div className="flex gap-3 items-center px-0 xs:px-2 lg:px-2 md:px-2">
            <div className="flex gap-2 items-center text-sm font-semibold ">
              <WiDayCloudy className="size-8 font-semibold" />
              <h2 className="">DayShift </h2>
              <h3 className="">{dashboardList?.dayShiftCheckins}</h3>
            </div>
            <hr className="text-white size-4 rotate-90"/>
            <div className="flex gap-2 items-center font-semibold">
              <IoCloudyNightOutline className="size-6 font-semibold" />
              <h2 className="">NightShift </h2>
              <h3 className="">{dashboardList?.nightShiftCheckins}</h3>
            </div>
          </div>
        </div>
        {authData?.response?.role !== "STAFF" && (
        <div className="bg-[#b52247] opacity-85 py-2 w-1/2 md:w-full sm:w-full xs:w-full rounded-lg px-2 items-center justify-center shadow-md hover:scale-105 text-white flex xl:flex-row lg:flex-col md:flex-col sm:flex-row xs:flex-col gap-4 ">
          <div className="flex flex-col items-center gap-4">
          <h2 className="font-semibold xl:text-2xl lg:text-lg md:text-lg xs:text-xl  sm:text-xl ">
            Today Income
          </h2>
          <div className="flex justify-center items-center gap-8">
            <TbReportMoney className="size-12 md:size-9 sm:size-10" />
            <h1 className="font-semibold text-2xl">
              {dashboardList?.dashboardIncomeDto?.dailyIncome?.toLocaleString()}{" "}
              <span className=" xl:text-2xl sm:text-xl">MMK</span>
            </h1>
          </div>
          <div className="xl:flex gap-3 px-0 xs:px-2 items-center  lg:px-2 md:px-2 xs:hidden lg:hidden md:hidden">
             <div className="flex gap-2 items-center text-sm font-semibold ">
              <WiDayCloudy className="size-8 font-semibold" />
              <h2 className="">DayIncome </h2>
              <h3 className="">{dashboardList?.dashboardIncomeDto?.dayShiftIncome}</h3>
            </div>
             <hr className="text-white size-4 rotate-90"/>
            <div className="flex gap-2 items-center font-semibold">
              <IoCloudyNightOutline className="size-6 font-semibold" />
              <h2 className="">NightIncome </h2>
              <h3 className="">{dashboardList?.dashboardIncomeDto?.nightShiftIncome}</h3>
            </div>
          </div>
        </div>
        <div className="flex gap-4 px-1">
        <div className="flex flex-col gap-3">
           <div className="flex gap-4 px-1">
            <img src={kpay} alt="" className="rounded-full size-6"/>
            <span className="">{dashboardList?.dashboardIncomeDto?.dayShiftKpay+dashboardList?.dashboardIncomeDto?.nightShiftKpay}</span>
            </div>
        <div className="flex gap-4 px-1">
          <span className="text-sm">DayShift Kpay</span>
          <span className="">{dashboardList?.dashboardIncomeDto?.dayShiftKpay}</span>
          </div>
           <div className="flex gap-4 px-1">
          <span className="text-sm">NightShift Kpay</span>
          <span className="">{dashboardList?.dashboardIncomeDto?.nightShiftKpay}</span>
          </div>
          </div>
           
           <div className="flex flex-col gap-3">
            <div className="flex gap-4 px-1">
            <BsCash className="rounded-full size-6"/>
            <span className="">{dashboardList?.dashboardIncomeDto?.dayShiftCash+dashboardList?.dashboardIncomeDto?.nightShiftCash}</span>
            </div>
          <div className="flex gap-4 px-1">
          <span className="text-sm">DayShift Cash</span>
          <span className="">{dashboardList?.dashboardIncomeDto?.dayShiftCash}</span>
          </div>
          <div className="flex gap-4 px-1">
          <span className="text-sm">NightShift Cash</span>
          <span className="">{dashboardList?.dashboardIncomeDto?.nightShiftCash}</span>
          </div>
          </div>
          </div>
        </div>
        )}
        <div className="bg-[#6e0505] w-1/2 md:w-full sm:w-full xs:w-full opacity-85 py-3 rounded-lg px-2 items-center justify-center shadow-md hover:scale-105 text-white flex xl:flex-row lg:flex-col md:flex-col sm:flex-row xs:flex-col gap-4 ">
          <div className="flex flex-col items-center gap-4">
          <h2 className="font-semibold xl:text-2xl lg:text-lg md:text-lg xs:text-xl sm:text-xl ">
            Room List
          </h2>
          <div className="flex justify-center items-center gap-8">
            <MdOutlineBedroomParent className="size-12 md:size-9 sm:size-10" />
            <h1 className="font-semibold text-2xl">48</h1>
          </div>
          <div className="gap-4 px-0 xs:px-2 items-center lg:px-2 md:px-2 xl:flex sm:flex xs:hidden lg:hidden md:hidden">
           
            <div className="flex gap-2 items-center font-semibold ">
              <span className="bg-[#00b300] size-4 rounded-full flex-shrink-0" />
              <h2>Available</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.availableRooms}
              </h3>
            </div>
              <hr className="text-white size-4 rotate-90"/>
            <div className="flex gap-2 items-center font-semibold">
              <span className="bg-black size-4 rounded-full flex-shrink-0" />
              <h2>Occupied</h2>
              <h3 className="text-sm">{occupied}</h3>
              </div>
           
          </div>
          </div>
          <div className="flex gap-4 px-1">
          <div className="flex flex-col gap-3">
          <div className="flex gap-2 items-center">
             <span className="bg-[#00b300] size-4 rounded-full flex-shrink-0" />
                 <h2>Available</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.availableRooms}
              </h3>
            </div>
             <div className="flex gap-2 items-center">
             <span className="bg-[#0600b3] size-4 rounded-full flex-shrink-0" />
                 <h2>Bookings</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.bookingRooms}
              </h3>
            </div>
            <div className="flex gap-2 items-center">
             <span className="bg-red-600 size-4 rounded-full flex-shrink-0" />
                 <h2>Long Stay</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.longStayRooms}
              </h3>
              </div>
              </div>
               <div className="flex flex-col gap-3">
            <div className="flex gap-2 items-center">
             <span className="bg-[#9A835F] size-4 rounded-full flex-shrink-0" />
                 <h2>Normal Stay</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.normalStayRooms}
              </h3>
            </div>
            <div className="flex gap-2 items-center">
             <span className="bg-black size-4 rounded-full flex-shrink-0" />
                 <h2>Sections</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.sectionRooms}
              </h3>
            </div>
            <div className="flex gap-2 items-center">
             <span className="bg-[#ffb31a] size-4 rounded-full flex-shrink-0" />
                 <h2>In Service</h2>
              <h3 className="text-sm">
                {dashboardList?.rooms?.serviceRooms + dashboardList?.rooms?.stayingInServiceRooms}
              </h3>
                </div>
                </div>
            </div>
          
        </div>
        {/* donut chart */}
        {/* <div className="w-2/5 xs:w-2/6 flex justify-center items-center">
          <div className="w-[350px] h-[200px]">
            <Doughnut data={data} options={options} />
          </div>
        </div> */}
      </div>

      <div className="bg-white  shadow-2xl py-5 px-4 sm:px-6 lg:px-8 3xl:px-16 max-w-[1920px] mx-auto rounded-lg">
        {Object.entries(dashboardList?.rooms || {})
          .filter(([key]) => Object.keys(floors).includes(key))
          .map(([floorName, rooms]) => {
            return (
              rooms.length > 0 && (
                <div
                  key={floorName}
                  className="flex flex-col md:flex-row items-center gap-4 mb-4"
                >
                  {" "}
                  {/* Unique key for each floor */}
                  <div className="w-full md:w-24 font-semibold text-left md:text-right ">
                    {floors[floorName]}
                  </div>
                  <div className="grid grid-cols-5 sm:grid-cols-9 gap-2 py-3 w-full ">
                    {rooms.map((r, index) => {
                      return (
                        // <Link
                        //   to={`/dashboard/rooms-detail/${r.no}`}
                        //   key={r.no}
                        // >
                        <div
                          className={`h-10 md:h-12 lg:h-14 rounded px-2 transition duration-200 hover:scale-105 hover:shadow-lg py-2 text-center text-2xl text-white font-medium shadow flex items-center justify-center 
                          ${
                            r.currentStatus === "AVAILABLE"
                              ? "bg-[#00b300]"
                              : r.currentStatus === "NORMAL_STAY"
                                ? "bg-[#9A835F]"
                                : r.currentStatus === "LONG_STAY"
                                  ? "bg-red-600"
                                  : r.currentStatus === "IN_SERVICE"
                                    ? "bg-[#ffb31a]"
                                    : r.currentStatus === "BOOKING"
                                    ? "bg-[#0600b3]"
                                      : r.currentStatus === "STAYING_IN_SERVICE"
                                      ? "bg-[#a400b3]"
                                      : "bg-black"
                          }`}
                        >
                          <button
                            type="button"
                            className="w-full"
                            onClick={() => {
                              if (r.currentStatus === "IN_SERVICE" || r.currentStatus === "STAYING_IN_SERVICE" ) {
                              changeRoomPopup(r);
                             
                                
                              }
                            }}
                            key={r.no}
                          >
                            {r.no}
                          </button>
                          {roomPopup.isOpen &&
                            (authData?.response?.role === "STAFF" ||
                            authData?.response?.role === "ADMIN") &&
                            selectedRoom && (
                            <ChangeRoomPopup
                              futureStatus={selectedRoom?.status}
                              id={selectedRoom?.id}
                              close={changeRoomCancel}
                            /> 
                          )}
                        </div>
                        // </Link>
                      );
                    })}
                  </div>
                </div>
              )
            );
          })}
      </div>
    </div>
  );
};

export default Dashboard;




