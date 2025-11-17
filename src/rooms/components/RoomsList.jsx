import React, { useState } from "react";
import { Link } from "react-router-dom";
import useRoomList from "../hooks/useRoomList";
import { ImSpinner3 } from "react-icons/im";
import { BiSolidError } from "react-icons/bi";

const RoomsList = () => {
 

  const floors = {
    fourth: "4th Floor",
    fifth: "5th Floor",
    seventh: "7th Floor",
    eighth: "8th Floor",
  };


  const { roomData, loading, selectedRoom, handleChange, status } =
    useRoomList();

    console.log("roomData",roomData)

  return (
    <>
      <div className="p-6 w-full">
        <div className="flex justify-between items-center pb-6 font-serif">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 3xl:text-5xl font-medium  hover:text-red-500 ">
            Room Overview
          </h1>
          <select
            value={selectedRoom}
            onChange={handleChange}
            name=""
            id=""
            className="w-1/10 py-2 px-2 border  text-white bg-red-500 rounded-md shadow-sm focus:outline-none focus:ring-2  "
          >
            <option value="" className="bg-gray-500">
              Select
            </option>
            {Object.entries(status).map(([key, value]) => (
              <option key={key} value={value} className="bg-gray-500">
                {value}
              </option>
            ))}
          </select>
        </div>
        <div className="bg-white  shadow-2xl py-5 px-4 sm:px-6 lg:px-8 3xl:px-16 max-w-[1920px] mx-auto rounded-lg">
          {loading ? (
            <div className="flex justify-center">
              <ImSpinner3 className="size-12" />
            </div>
          ) : Object.values(roomData?.response || {}).every(
              (room) => !room || room.length === 0
            ) ? (
            <div className="text-center flex flex-col gap-6 items-center justify-center text-2xl text-gray-500 py-20">
              <BiSolidError className="size-12" />
              {selectedRoom} is not found!
            </div>
          ) : (
            Object.entries(roomData?.response || {}).
            filter(([key]) => Object.keys(floors).includes(key))
          .map(([floorName, rooms]) => {
            // const filteredRooms = rooms; 
              // return (
              //   <div key={key}>
              //     {Object.entries(floors).map((floor, index) => {
              //       const floorName = floor[0];
              //       console.log("room",room)
              //       let filteredRooms
              //       if(key === "fourth" || key ==="fifth" || key === "seventh" || key==="eighth"){
              //      filteredRooms = room?.filter(
              //         (r) => r.floor === floorName
              //       );
              //     }
              //     x
              //     console.log("rooms",filteredRooms)
                    return (
                      rooms.length > 0 && (
                        <div
                          key={floorName}
                          className="flex flex-col md:flex-row items-center gap-4 mb-4"
                        >
                          {" "}
                          {/* Unique key for each floor */}
                          <div className="w-full md:w-24 font-semibold text-left md:text-right font-serif">
                             {floors[floorName]}
                          </div>
                          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 py-3 w-full font-serif">
                            {rooms.map((r, index) => {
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
                              ? "bg-blue-500"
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
                 
                  }))
}
                
        </div>
      </div>
    </>
  );
};

export default RoomsList;
