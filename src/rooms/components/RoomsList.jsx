import React from "react";
import { Link } from "react-router-dom";

const RoomsList = () => {
  const statusColors = {
    available: "bg-[#ABDAA6] text-white",
    booked: "bg-[#8BA6E6] text-white",
    unavailable: "bg-[#E68B9F] text-white",
  };

  const floors = ["4th Floor", "5th Floor", "7th Floor", "8th Floor"];

  const rooms = [
    [" 1 ", "2", "3", "4", "10", "11", "12", "13", "14"],
    ["5", "6", "7", "8", "15", "16", "17", "19"],
    [
      "701",
      "702",
      "703",
      "704",
      "705",
      "706",
      "707",
      "718",
      "715",
      "716",
      "717",
      "719",
      "720",
      "721",
      "722",
      "723",
    ],
    [
      "801",
      "802",
      "803",
      "804",
      "809",
      "810",
      "811",
      "812",
      "813",
      "814",
      "815",
      "816",
      "817",
    ],
  ];

  // Mock statuses: 'available' | 'booked' | 'unavailable'
  const getRoomStatus = (roomId) => {
    if (roomId.endsWith("1") || roomId.endsWith("6")) return "unavailable";
    if (roomId.endsWith("2") || roomId.endsWith("3")) return "booked";
    return "available";
  };
  return (
    <>
      <div className="p-6 w-full">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl 3xl:text-5xl font-medium font-serif hover:text-red-500 pb-4  ">
          Room Overview
        </h1>
        <div className="bg-white shadow-2xl py-5 px-4 sm:px-6 lg:px-8 3xl:px-16 max-w-[1920px] mx-auto rounded-lg">
          {floors.map((floor, index) => (
            <div
              key={floor}
              className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4"
            >
              <div className="w-full md:w-24 font-semibold text-left md:text-right font-serif">
                {floor}
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 py-3 w-full font-serif">
                {rooms[index].map((roomId) => {
                  const status = getRoomStatus(roomId);
                  const trimmedId = roomId.trim();

                  return (
                      <Link key={roomId} to={`/dashboard/rooms-detail/${trimmedId }`}>
                    <div
                      key={roomId}
                      className={`h-10 md:h-12 lg:h-14 rounded px-2 py-2 text-center font-medium shadow flex items-center justify-center ${statusColors[status]}`}
                    >
                      {roomId}
                    </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
           {/* <Link to="/dashboard/rooms-add"
          className={`px-4 py-1.5 text-md font-medium transition-all rounded-lg  font-serif bg-[#C51114BD] text-white shadow-xl `}
        >
          Add Customer
        </Link> */}
        </div>

       
      </div>
    </>
  );
};

export default RoomsList;
