import React, { useEffect, useState } from "react";
import { useReservationDetail } from "../hooks/useReservationDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { formatCreatedAt } from "../../utils/date";
import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";
import { useCreateReservation } from "../hooks/useCreateReservation";
import { BiX } from "react-icons/bi";

const ReservationDetail = () => {
  const { currentReservation } = useReservationDetail();

  const { onCheckout, handleChangeRoom } = useCheckoutRoomChange();
  const { register, roomListName, watch, setValue , handleChangeRoomClick,   showSelect,closeChangeRoom } = useCreateReservation();


  const selectedRoom = watch("roomId");
  
  useEffect(() => {
    if (currentReservation?.roomDetails?.no) {
      setValue("roomId", currentReservation?.roomDetails?.no);
    }
  }, [currentReservation, setValue]);

  return (
    <div className="p-6 w-full">
      {/* Header */}
      <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6">
        <Link
          to="/dashboard/reservation"
          className="text-2xl font-medium font-serif hover:text-red-500 underline"
        >
          Reservation Overview
        </Link>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <h1 className="text-2xl font-medium font-serif text-gray-700">
          Reservation Details
        </h1>
        <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
        <span className="text-gray-600 font-serif">
          {currentReservation?.guestDetails?.name || "None"}
        </span>
      </div>

      {/* Main Card */}
      <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg">
        <div className="flex justify-between mb-6">
          {/* Left Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Reservation Properties
            </h2>

            <div className="space-y-4">
              {[
                {
                  label: "Stay Type",
                  value: currentReservation?.stayType || "None",
                  highlightColor: true,
                },
                {
                  label: "No Of Guests",
                  value: currentReservation?.noOfGuests || "None",
                },
                {
                  label: "Days Of Stay",
                  value: currentReservation?.daysOfStay || "None",
                },
                {
                  label: "CheckIn Time",
                  value:
                    formatCreatedAt(currentReservation?.checkInTime) || "None",
                },
                {
                  label: "CheckOut Time",
                  value: currentReservation?.checkOutTime
                    ? formatCreatedAt(currentReservation?.checkOutTime)
                    : "None",
                },

                {
                  label: "Registered Staff",
                  value: currentReservation?.registeredStaff || "None",
                },
                {
                  label: "Price Per Night",
                  value: currentReservation?.pricePerNight || "None",
                },
                {
                  label: "Deposit Amount",
                  value: currentReservation?.depositAmount || "None",
                },
                {
                  label: "Total Price",
                  value: currentReservation?.totalPrice || "None",
                },

                {
                  label: "Left Price",
                  value: currentReservation?.leftPrice || "None",
                  highlight: true,
                },
              ].map((item, idx) => {
                // color logic mapping
                const colorClass =
                  {
                    NORMAL: "text-sky-500 ",
                    LONG: "text-yellow-600 ",
                  }[item.value] ||
                  (item.highlight ? "text-red-600 font-bold" : "text-black");

                const bgClass = item.highlight
                  ? "bg-red-50"
                  : idx >= 6
                  ? "bg-gray-50"
                  : "";

                return (
                  <div
                    key={idx}
                    className={`flex justify-between items-center py-2 px-3 rounded-md transition-colors ${bgClass}`}
                  >
                    <span className="text-gray-700 font-medium font-serif">
                      {item.label}
                    </span>
                    <span className={`text-base font-serif ${colorClass}`}>
                      {item.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="w-1/2 px-6">
            <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
              Room and Guest Properties
            </h2>

            <div className="space-y-4">
              {[
                {
                  label: "Current Status",
                  value:
                    currentReservation?.roomDetails?.currentStatus || "None",
                  highlight: true,
                },
                {
                  label: "Room No",
                  value: currentReservation?.roomDetails?.no || "None",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3  border-gray-100 last:border-0"
                >
                  <span className="text-gray-700 font-medium font-serif">
                    {item.label}
                  </span>
                  {/* <span className="text-black text-base font-serif"> */}
                  <span
                    className={`text-base font-serif ${
                      {
                        AVAILABLE: "text-green-600 ",
                        NORMAL_STAY: "text-sky-500 ",
                        LONG_STAY: "text-yellow-600 ",
                        IN_SERVICE: "text-pink-600 ",
                      }[item.value] || "text-black"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {[
                {
                  label: "Name",
                  value: currentReservation?.guestDetails?.name || "None",
                },

                {
                  label: "NRC",
                  value: currentReservation?.guestDetails?.nrc || "None",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-3 border-gray-100 last:border-0"
                >
                  <span className="text-gray-700 font-medium font-serif">
                    {item.label}
                  </span>
                  <span
                    className={`text-black text-base font-serif ${
                      item.color || ""
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-end mt-6">
              {/* Checkout Button */}
              <button
                onClick={() => {
                  onCheckout();
                  // console.log("Button clicked, checkoutData:", checkoutData);
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-medium text-white cursor-pointer 
               bg-[#C39596]
               hover:from-green-600 hover:to-green-700 
               transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Checkout
              </button>

              {/* Conditional Change Room Section */}
              {!showSelect ? (
                <button
                    onClick={handleChangeRoomClick}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-white 
                 bg-gradient-to-r from-red-500 to-red-600 
                 hover:from-red-600 hover:to-[#C39596] 
                 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
                >
                  Change Room
                </button>
              ) : (
                <div
                  className="flex flex-col sm:flex-row items-center gap-3 
                 bg-white border border-gray-100 shadow-md rounded-xl 
                 px-4 py-2 animate-fadeIn"
                >
                  <button
                    onClick={() =>
                      handleChangeRoom(currentReservation?.id, selectedRoom)
                    }
                    disabled={!selectedRoom}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold text-white 
                    transition-all duration-300 shadow-md
                    ${
                      selectedRoom
                        ? "bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg hover:scale-[1.03] cursor-pointer"
                        : "bg-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Confirm
                  </button>
                  {/* <select
                    {...register("roomId", { valueAsNumber: true })}
                    value={selectedRoom || ""}
                    className="min-w-[180px] h-10 rounded-lg px-3 py-2 border border-gray-300 
                   text-gray-700 bg-gray-50 focus:ring-2 focus:ring-red-400 
                   focus:border-red-400 transition-all duration-300"
                  >
                    <option value="" disabled>
                      Select Room
                    </option>
                    {Array.isArray(roomListName) &&
                      roomListName.map((roomName) => (
                        <option key={roomName.no} value={roomName.no}>
                          {roomName.name}
                        </option>
                      ))}
                  </select> */}
                   <div className="flex flex-col sm:flex-row sm:items-center gap-4">
             
              <select
                {...register("roomId", { valueAsNumber: true })}
                className="w-[202px] h-11 rounded-lg p-2 shadow-md border border-gray-200 focus:ring-2 focus:ring-red-300 overflow-y-auto "
              >
                <option value="" className="text-black">Select Room</option>

                {Array.isArray(roomListName) &&
                  roomListName.map((roomName) => (
                    <option key={roomName.no} value={roomName.no}>
                      {roomName.name}
                    </option>
                  ))}
              </select>
            </div>

                  <button
                    onClick={closeChangeRoom }
                    className="text-gray-500 text-sm hover:text-red-500 transition-colors duration-300"
                  >
                    <BiX className="size-6" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetail;
