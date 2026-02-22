import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useRoomList from "../hooks/useRoomList";
import { ImSpinner3 } from "react-icons/im";
import { BiSolidError } from "react-icons/bi";
import NotFoundData from "../../common/components/NotFoundData";
import Pagination from "../../common/components/Pagination";
const RoomsList = () => {
  const navigate = useNavigate();

  // const floors = {
  //   fourth: "4th Floor",
  //   fifth: "5th Floor",
  //   seventh: "7th Floor",
  //   eighth: "8th Floor",
  // };

  const { roomData, loading,totalItems,
    totalPages,
    size,
    page,
    setPage, } =
    useRoomList();

  // console.log("roomData", roomData);

  return (
    <div className="px-8 ">
      <h2 className=" text-xl font-semibold text-[#C51114BD] py-5">
        Room List
      </h2>
      <div className="overflow-x-auto shadow-md rounded p-4 xl:max-w-full  bg-white my-4">
        <table className="w-full text-sm table-auto border-collapse  rounded-lg ">
          <thead>
            <tr className="bg-regal-pink opacity-85 text-white text-left rounded-lg px-4 ">
              <th className="p-3 ">Room No.</th>
              <th className="p-3 ">Price</th>
              <th className="p-3 ">Capacity</th>
              <th className="p-3 ">Floor</th>
              <th className="p-3 ">Status</th>
              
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
            ) : roomData?.length > 0 ? (
              <>
                {roomData?.map((room, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-100 h-[50px] text-black"
                    onClick={() =>
                      navigate(`/dashboard/rooms-detail/${room.no}`)
                    }
                  >
                   <td className="p-4 ">{room.no}</td>
                    <td className="p-4 ">{room.basePrice}</td>
                    <td className="p-4 ">{room.capacity}</td>
                    <td className="p-4 ">{room.floor}</td>
                    <td className="p-4  text-white">
                      <span
                        className={`px-2 py-1 rounded-lg ${
                          room.currentStatus === "AVAILABLE"
                            ? "bg-[#00b300]"
                            : room.currentStatus === "IN_SERVICE"
                            ? "bg-[#ffb31a]"
                            : room.currentStatus === "NORMAL_STAY" ?"bg-[#9A835F]"
                            : room.currentStatus === "LONG_STAY"? "bg-red-600"
                                : room.currentStatus === "BOOKING" ? "bg-[#0600b3]"
                                  :room.currentStatus === "STAYING_IN_SERVICE" ? "bg-[#a400b3]"
                            : "bg-black"
                        }`}
                      >
                        {room?.currentStatus === "STAYING_IN_SERVICE" ? "MAKEUP" : room?.currentStatus}
                      </span>
                    </td>
                    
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
      <div className="mt-2">
            <Pagination
              currentPage={page} // 0-based page index
              totalPages={totalPages} // total page count
              size={size} // items per page
              totalItems={totalItems} // total count of items
              handlePageChange={setPage} // page click handler
            
            />
          </div>
    </div>
  );
};

export default RoomsList;
