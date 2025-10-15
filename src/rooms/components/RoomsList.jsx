import React from "react";
import { Link } from "react-router-dom";
import useRoomList from "../hooks/useRoomList";
import { ImSpinner3 } from "react-icons/im";
import { BiSolidError } from "react-icons/bi";
const RoomsList = () => {
  // const statusColors = {
  //   available: "bg-[#ABDAA6] text-white",
  //   booked: "bg-[#8BA6E6] text-white",
  //   unavailable: "bg-[#E68B9F] text-white",
  // };

  const floors = {
    FOURTH: "4th Floor",
    FIFTH: "5th Floor",
    SEVENTH: "7th Floor",
    EIGHTH: "8th Floor",
  };

  const { roomData, loading } = useRoomList();

  return (
    <>
      <div className="p-6 w-full">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 3xl:text-5xl font-medium font-serif hover:text-red-500 pb-4  ">
          Room Overview
        </h1>

        <div className="bg-white  shadow-2xl py-5 px-4 sm:px-6 lg:px-8 3xl:px-16 max-w-[1920px] mx-auto rounded-lg">
          {loading? <div className="flex justify-center"><ImSpinner3 className="size-12"/></div> :   (
            <div>
          {Object.entries(roomData?.response || {}).map(([key, room], i) => {
            console.log("roon",room)
            return (
              <div key={key}>
                {Object.entries(floors).map((floor, index) => {
                  const floorName = floor[0];
                  const filteredRooms = room?.filter(
                    (r) => r.floor === floorName
                  );

                  return (
                    filteredRooms.length > 0 && (
                      <div
                        key={index}
                        className="flex flex-col md:flex-row items-center gap-4 mb-4"
                      >
                        {" "}
                        {/* Unique key for each floor */}
                        <div className="w-full md:w-24 font-semibold text-left md:text-right font-serif">
                          {floor[1]}
                        </div>
                        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 py-3 w-full font-serif">
                          {filteredRooms.map((r, index) => {
                            return (
                              <Link
                                to={`/dashboard/rooms-detail/${r.no}`}
                                key={r.no}
                              >
                                <div
                                  className={`h-10 md:h-12 lg:h-14 rounded px-2 py-2 text-center text-2xl text-white font-medium shadow flex items-center justify-center 
                          ${
                            r.currentStatus === "AVAILABLE"
                              ? "bg-green-500"
                              : r.currentStatus === "NORMAL_STAY"
                              ? "bg-sky-600"
                              : r.currentStatus === "LONG_STAY"
                              ? "bg-yellow-500"
                              : r.currentStatus === "IN_SERVICE"
                              ? "bg-pink-500"
                              : "bg-gray-400"
                          }`}
                                >
                                  {r.no}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )
                  );
                })}
              </div>
            );
          })}
          </div>
          )}
        </div>
      </div>
    </>
  );
};

export default RoomsList;
