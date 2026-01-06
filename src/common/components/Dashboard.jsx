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
ChartJS.register(ArcElement, Tooltip, Legend);
const Dashboard = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { dashboardList, loading, data, options, changeRoomPopup,roomPopup } = useDashboard();
  // console.log("dashboard", dashboardList);
  const floors = {
    fourth: "4th Floor",
    fifth: "5th Floor",
    seventh: "7th Floor",
    eighth: "8th Floor",
  };
  return (
    <div className="m-5 xs:m-0 sm:m-5">
      <div className="flex sm:flex-col xs:flex-col xs:gap-6 sm:gap-10 md:flex-row  lg:flex-row justify-between items-center my-5 mt-10">
        <div className="bg-red-700 py-2 rounded-lg items-center justify-center shadow-md hover:bg-red-400 text-white flex flex-col gap-4 md:w-1/4    sm:w-1/2 xs:w-1/2">
          <div className="flex justify-center items-center gap-10">
            <IoIosPeople className="size-12 md:size-9 sm:size-10" />
            <h1 className="font-semibold text-2xl">
              {dashboardList?.noOfCheckins}
            </h1>
          </div>
          <h2 className="font-semibold xl:text-2xl lg:text-lg md:text-lg  sm:text-xl ">
            No. of check-ins
          </h2>
        </div>
        <div className="bg-regal-pink py-2 rounded-lg items-center justify-center shadow-md hover:bg-pink-300 text-white flex flex-col gap-4 md:w-1/4 sm:w-1/2 xs:w-1/2">
          <div className="flex justify-center items-center gap-8">
            <TbReportMoney className="size-12 md:size-9 sm:size-10" />
            <h1 className="font-semibold text-2xl">
              {dashboardList?.dailyIncome?.toLocaleString()}{" "}
              <span className=" xl:text-2xl sm:text-xl">MMK</span>
            </h1>
          </div>
          <h2 className="font-semibold xl:text-2xl lg:text-lg md:text-lg  sm:text-xl ">Today Revenue</h2>
        </div>
        {/* donut chart */}
        <div className="w-2/5 xs:w-2/6 flex justify-center items-center">
          <div className="w-[350px] h-[200px]">
            <Doughnut data={data} options={options} />
          </div>
        </div>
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
                        <div className={`h-10 md:h-12 lg:h-14 rounded px-2 transition duration-200 hover:scale-105 hover:shadow-lg py-2 text-center text-2xl text-white font-medium shadow flex items-center justify-center 
                          ${
                            r.currentStatus === "AVAILABLE"
                              ? "bg-[#00b300]"
                              : r.currentStatus === "NORMAL_STAY"
                              ? "bg-[#cc66ff]"
                              : r.currentStatus === "LONG_STAY"
                              ? "bg-[#ff6699]"
                              : r.currentStatus === "IN_SERVICE"
                              ? "bg-[#ffb31a]"
                              : r.currentStatus === "BOOKING"
                              ? "bg-[#66ccff]"
                              : "bg-gray-400"
                          }`}>
                        <button type="button" className="w-full"
                          onClick={() => {
                            if (r.currentStatus === "IN_SERVICE") {
                              setSelectedRoom({id:r.no,status:"AVAILABLE"})
                              changeRoomPopup()
                            }
                          }}
                          key={r.no}
                         
                        >
                          {r.no}
                        </button>
                        {roomPopup.isOpen && (<ChangeRoomPopup status={selectedRoom.status} id={selectedRoom.id}
                         close={roomPopup.close}/>)}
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
