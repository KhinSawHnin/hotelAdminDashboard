import React, { useEffect, useState } from "react";
import { useReservationDetail } from "../hooks/useReservationDetail";
import { Link } from "react-router-dom";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { formatCreatedAt } from "../../utils/date";
import { useCheckoutRoomChange } from "../hooks/useCheckoutRoomChange";
import { useCreateReservation } from "../hooks/useCreateReservation";
import { BiX } from "react-icons/bi";
import ReservationVoucherListTable from "./ReservationVoucherListTable";
import { useReservationVoucherList } from "../hooks/useReservationVoucherList";

const ReservationDetail = () => {
  const { currentReservation } = useReservationDetail();

  const { onCheckout, handleChangeRoom } = useCheckoutRoomChange();
  const {
    register,
    roomListName,
    watch,
    setValue,
    handleChangeRoomClick,
    showSelect,
    closeChangeRoom,
  } = useCreateReservation();

  const selectedRoom = watch("roomId");

  useEffect(() => {
    if (currentReservation?.roomDetails?.no) {
      setValue("roomId", currentReservation?.roomDetails?.no);
    }
  }, [currentReservation, setValue]);

  const { activeStatus, setActiveStatus } = useReservationVoucherList();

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
      {/*Action Buttons  */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-end mb-6">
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
        {/* Change Room */}
        <button
          onClick={handleChangeRoomClick}
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-white 
            bg-gradient-to-r from-red-500 to-red-600 
            hover:from-red-600 hover:to-[#C39596] 
            transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
        >
          Change Room
        </button>
      </div>

      {/* ======= Popup Modal for Change Room ======= */}
      {showSelect && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] sm:w-[400px] animate-fadeIn relative">
            {/* Close Button */}
            <button
              onClick={closeChangeRoom}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition"
            >
              <BiX className="size-6" />
            </button>

            <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center font-serif">
              Change Room
            </h2>

            <div className="flex flex-col gap-4">
              {/* Room Selector */}
              <select
                {...register("roomId", { valueAsNumber: true })}
                className="w-full h-11 rounded-lg p-2 border border-gray-300 shadow-sm focus:ring-2 focus:ring-red-400 focus:border-red-400 transition"
              >
                <option value="">Select Room</option>
                {Array.isArray(roomListName) &&
                  roomListName.map((roomName) => (
                    <option key={roomName.no} value={roomName.no}>
                      {roomName.name}
                    </option>
                  ))}
              </select>

              {/* Confirm Button */}
              <button
                onClick={() =>
                  handleChangeRoom(currentReservation?.id, selectedRoom)
                }
                disabled={!selectedRoom}
                className={`w-full py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-300 shadow-md ${
                  selectedRoom
                    ? "bg-gradient-to-r from-red-500 to-red-600 hover:scale-[1.03]"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Card */}
      <div className="space-y-4 bg-white shadow-2xl py-5 rounded-lg">
        <div className="flex justify-between mb-6 divide-x divide-gray-600">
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
                  label: "Name",
                  value: currentReservation?.guestDetails?.name || "None",
                },
                {
                  label: "Room No",
                  value: currentReservation?.roomDetails?.no || "None",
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

            <div className="mt-7">
              <h2 className="text-base font-serif text-red-600 border-l-4 border-red-400 pl-2 mb-4">
                Payment
              </h2>

              <div className="space-y-4">
                {[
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
          </div>
        </div>
      </div>

      {/* Payment method */}
      <div>
        <h2 className="text-2xl font-medium font-serif py-6">Voucher List</h2>

        <div className="flex justify-between items-start  w-full">
          {/* Tabs */}
          <div className="flex gap-0">
            {/* Unpaid Button */}
            <button
              onClick={() => setActiveStatus("Unpaid")}
              className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif
        ${
          activeStatus === "Unpaid"
            ? "bg-[#C51114BD] text-white shadow-xl"
            : "bg-white text-[#b33e3e] shadow-md "
        }
      `}
            >
              Unpaid
            </button>
            {/* Paid Button */}
            <button
              onClick={() => setActiveStatus("Paid")}
              className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif
        ${
          activeStatus === "Paid"
            ? "bg-[#C51114BD] text-white shadow-xl"
            : "bg-white text-[#b33e3e] shadow-md "
        }
      `}
            >
              Paid
            </button>
          </div>

          <div>
            <button
              onClick={() => setActiveStatus("Unpaid")}
              className={`px-4 py-1.5 text-md font-medium transition-all rounded-lg  font-serif bg-[#C39596] text-white shadow-xl  
      `}
            >
              Payment
            </button>
          </div>
        </div>
        <ReservationVoucherListTable status={activeStatus} />
      </div>
    </div>
  );
};

export default ReservationDetail;
