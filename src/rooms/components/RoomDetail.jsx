import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { BiX } from "react-icons/bi";
import { ImSpinner3 } from "react-icons/im";
import {
  MdKeyboardDoubleArrowRight,
  MdOutlineArrowDropDown,
} from "react-icons/md";
import { Link } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaRegCalendarAlt } from "react-icons/fa";
import useRoomDetailData from "../hooks/useRoomDetailData";
import { formatCreatedAt } from "../../utils/date";
import { changeRoomStatus, fetchRoomById } from "../../stores/roomSlice";
import ChangePricePopup from "./ChangePricePopup";
const RoomDetail = () => {
  const [status, setStatus] = useState("");

  // const [moveRoomChoice, setMoveRoomChoice] = useState("no");
  const [showModal, setShowModal] = useState(false);

  const handleStatusChange = () => {
    if (!status) return;
    alert(`Room status changed to: ${status}`);
  };
  const [open,setOpen]=useState(false);
  const { control } = useForm();
  const { roomData, loading, error, dispatch, id } = useRoomDetailData();
  const ChangeStatus = async (status) => {
    await dispatch(changeRoomStatus({ id, status })).unwrap();
    await dispatch(fetchRoomById({ id })).unwrap();
  };
   const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  return (
    <>
      <div className="p-4 w-full ">
        <div className="flex items-center gap-2 text-2xl font-medium font-serif mb-6 ">
          <Link
            to="/dashboard/rooms"
            className="text-2xl font-medium font-serif hover:text-red-500 "
          >
            Room Overview
          </Link>
          <MdKeyboardDoubleArrowRight className="text-gray-500 size-6" />
          <span>{roomData?.response?.no}</span>
        </div>
        {loading ? (
          <div className="flex justify-center">
            <ImSpinner3 className="size-12" />
          </div>
        ) : (
          <div className="space-y-4 bg-white shadow-2xl py-5  rounded-lg ">
            {/* Top Info Section */}
            <div className="flex justify-between mb-6">
              {/* Room Properties */}
              <div className="w-1/2 px-6">
                <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-8">
                  Room Properties
                </h2>
                <div>
                  <div className="space-y-4">
                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium font-serif">
                        Room Type
                      </span>
                      <span className="text-gray-900 font-serif">
                        {roomData?.response?.roomType}
                      </span>
                    </div>

                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium font-serif">
                        Base Price
                      </span>
                      <span className="text-gray-900 font-serif">
                        {roomData?.response?.basePrice} MMK
                      </span>
                    </div>
                   

                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium font-serif">
                        Available Person
                      </span>
                      <span className="text-gray-900 font-serif">
                        {roomData?.response?.capacity} nos
                      </span>
                    </div>

                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium font-serif">
                        Current Status
                      </span>
                      <span
                        className={`font-medium font-serif ${
                          roomData?.response?.currentStatus === "AVAILABLE"
                            ? "text-[#00b300]"
                            : roomData?.response?.currentStatus ===
                              "NORMAL_STAY"
                            ? "text-[#cc66ff]"
                            : roomData?.response?.currentStatus === "LONG_STAY"
                            ? "text-[#ff6699]"
                            : roomData?.response?.currentStatus === "IN_SERVICE"
                            ? "text-[#ffb31a]"
                            :roomData?.response?.currentStatus === "BOOKING" 
                            ? "text-[#66ccff]"
                            : "text-gray-400"
                        }`}
                      >
                        {roomData?.response?.currentStatus}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Information */}
              <div className="w-1/2 px-6">
                <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-8">
                  Guest Information
                </h2>
                {roomData?.response?.guestInfo === null ? (
                  <div className="text-gray-500 flex font-serif justify-center pt-5 text-xl">
                    No Guest Info
                  </div>
                ) : (
                  <div>
                    <div className="space-y-4">
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium font-serif">
                          Name
                        </span>
                        <span className="text-gray-900 font-serif">
                          {roomData?.response?.guestInfo.guestName}
                        </span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium font-serif">
                          Phone No
                        </span>
                        <span className="text-gray-900 font-serif">
                          {roomData?.response?.guestInfo.guestPhone}
                        </span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium font-serif">
                          Days of Stay
                        </span>
                        <span className="text-gray-900 font-serif">
                          {roomData?.response?.guestInfo.daysOfStay}
                        </span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium font-serif">
                          Check-in Date
                        </span>
                        <span className="text-gray-900 font-serif">
                          {formatCreatedAt(
                            roomData?.response?.guestInfo.checkInTime
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium font-serif">
                          no of Guests
                        </span>
                        <span className="text-gray-900 font-serif">
                          {roomData?.response?.guestInfo.noOfGuests} nos
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Divider Line */}
            <hr className="m-6 border-gray-300" />

            {/* Change Room Status */}
            {authData.response.role !== "STAFF" && (
            <div>
            <div className="px-6">
              <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-8 ">
                Change Room Status
              </h2>
            </div>
            <div className="flex font-serif px-6 gap-4 pb-6">
              <button onClick={()=>setOpen(true)} className="bg-regal-pink text-white px-3 py-1 rounded-lg">
                Change Price
              </button>
              {open && <ChangePricePopup setOpen={setOpen}/>}

              {(roomData?.response?.currentStatus === "AVAILABLE" ||
                roomData?.response?.currentStatus === "IN_SERVICE") && (
                <button
                  onClick={() =>
                    ChangeStatus(
                      roomData?.response?.currentStatus === "AVAILABLE"
                        ? "IN_SERVICE"
                        : "AVAILABLE"
                    )
                  }
                  className={`${
                    roomData?.response?.currentStatus === "AVAILABLE"
                      ? "bg-[#ffb31a] text-white px-3 py-1 rounded-lg"
                      : "bg-green-500 text-white px-3 py-1 rounded-lg"
                  }`}
                >
                  {roomData?.response?.currentStatus === "AVAILABLE"
                    ? "Mark as In Service"
                    : roomData?.response?.currentStatus === "IN_SERVICE"
                    ? "Mark as Available"
                    : "None"}{" "}
                </button>
              )}
            </div>
            </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default RoomDetail;
