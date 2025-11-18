import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useRoomList from "../hooks/useRoomList";
import { ImSpinner3 } from "react-icons/im";
import { BiSolidError } from "react-icons/bi";
import NotFoundData from "../../common/components/NotFoundData";
const RoomsList = () => {
  const navigate = useNavigate();

  // const floors = {
  //   fourth: "4th Floor",
  //   fifth: "5th Floor",
  //   seventh: "7th Floor",
  //   eighth: "8th Floor",
  // };

  const { roomData, loading, selectedRoom, handleChange, status } =
    useRoomList();

  console.log("roomData", roomData);

  return (
    <>
      <h2 className="font-serif text-xl font-semibold text-[#C51114BD] p-5">
        Room List
      </h2>
      <div className="overflow-x-auto shadow-md rounded p-4 bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-[#C51114BD] text-white text-left rounded-lg px-4 font-serif">
              <th className="p-3 font-serif">No.</th>
              <th className="p-3 font-serif">Price</th>
              <th className="p-3 font-serif">Capacity</th>
              <th className="p-3 font-serif">Floor</th>
              <th className="p-3 font-serif">Status</th>
              <th className="p-3 font-serif">Room No.</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="py-6">
                  <div className="flex justify-center">
                    <ImSpinner3 className="size-12" />
                  </div>
                </td>
              </tr>
            ) : roomData?.response?.contents?.length > 0 ? (
              <>
                {roomData?.response?.contents?.map((room, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-100 h-[50px] text-black"
                    onClick={() =>
                      navigate(`/dashboard/rooms-detail/${room.no}`)
                    }
                  >
                    <td className="p-4 font-serif">{i + 1}</td>
                    <td className="p-4 font-serif">{room.basePrice}</td>
                    <td className="p-4 font-serif">{room.capacity}</td>
                    <td className="p-4 font-serif">{room.floor}</td>
                    <td className="p-4 font-serif text-white">
                      <span
                        className={`px-2 py-1 rounded-lg ${
                          room.currentStatus === "AVAILABLE"
                            ? "bg-green-500"
                            : room.currentStatus === "IN_SERVICE"
                            ? "bg-pink-500"
                            : "bg-blue-500"
                        }`}
                      >
                        {room.currentStatus}
                      </span>
                    </td>
                    <td className="p-4 font-serif">{room.no}</td>
                  </tr>
                ))}
              </>
            ) : (
              <td colSpan={8} className="py-6">
                <div className="flex justify-center">
                  <NotFoundData />
                </div>
              </td>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default RoomsList;
