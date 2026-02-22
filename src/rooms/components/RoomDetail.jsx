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
import { formatCreatedAt, formatMyanmarDateTime, getTodayAtNoon } from "../../utils/date";
import { changeRoomStatus, fetchRoomById } from "../../stores/roomSlice";
import ChangePricePopup from "./ChangePricePopup";
import ChangeRoomPopup from "./ChangeRoomPopup";
const RoomDetail = () => {


  // const [moveRoomChoice, setMoveRoomChoice] = useState("no");
  const [showModal, setShowModal] = useState(false);
  const [status, setStatus] = useState(null);
  const handleStatusChange = () => {
    if (!status) return;
    alert(`Room status changed to: ${status}`);
  };
  const [open,setOpen]=useState(false);
  const { control } = useForm();
  const { roomData, loading, error, dispatch, id ,changePopup,handleStatusCancel,
    handleRoomChangePopup} = useRoomDetailData();

   const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  return (
    <>
      <div className="p-4 w-full ">
        <div className="flex items-center gap-2 text-2xl font-medium  mb-6 ">
          <Link
            to="/dashboard/rooms"
            className="text-2xl font-medium  hover:text-red-500 "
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
                <h2 className="text-base   text-red-600 border-l-4 border-red-400 pl-2 mb-8">
                  Room Properties
                </h2>
                <div>
                  <div className="space-y-4">
                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium ">
                        Room Type
                      </span>
                      <span className="text-gray-900 ">
                        {roomData?.response?.roomType}
                      </span>
                    </div>

                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium ">
                        Base Price
                      </span>
                      <span className="text-gray-900 ">
                        {roomData?.response?.basePrice} MMK
                      </span>
                    </div>
                   

                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium ">
                        Available Person
                      </span>
                      <span className="text-gray-900 ">
                        {roomData?.response?.capacity} nos
                      </span>
                    </div>

                    <div className="flex justify-between py-2">
                      <span className="text-gray-700 font-medium ">
                        Current Status
                      </span>
                      <span
                        className={`font-medium  ${
                          roomData?.response?.currentStatus === "AVAILABLE"
                            ? "text-[#00b300]"
                            : roomData?.response?.currentStatus ===
                              "NORMAL_STAY"
                            ? "text-[#9A835F]"
                            : roomData?.response?.currentStatus === "LONG_STAY"
                            ? "text-[#ff6699]"
                            : roomData?.response?.currentStatus === "IN_SERVICE"
                            ? "text-[#ffb31a]"
                            :roomData?.response?.currentStatus === "BOOKING" 
                                    ? "text-[#0600b3]"
                                    :roomData?.response?.currentStatus ==="STAYING_IN_SERVICE"? "text-[#a400b3]"
                            : "text-black"
                        }`}
                      >
                        {roomData?.response?.currentStatus === "STAYING_IN_SERVICE" ? "MAKEUP" : roomData?.response?.currentStatus}
                      </span>
                      </div>
                      
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium ">
                          Last InService Staff
                        </span>
                        <span className="text-gray-900 ">{ roomData?.response?.lastInServiceStaff?  roomData?.response?.lastInServiceStaff : 'None'}</span>
                        </div>
                  </div>
                </div>
              </div>

              {/* Guest Information */}
              <div className="w-1/2 px-6">
                <h2 className="text-base   text-red-600 border-l-4 border-red-400 pl-2 mb-8">
                  Guest Information
                </h2>
                {roomData?.response?.guestInfo === null ? (
                  <div className="text-gray-500 flex  justify-center pt-5 text-xl">
                    No Guest Info
                  </div>
                ) : (
                  <div>
                    <div className="space-y-4">
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium ">
                          Name
                        </span>
                        <span className="text-gray-900 ">
                          {roomData?.response?.guestInfo.guestName}
                        </span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium ">
                          Phone No
                        </span>
                        <span className="text-gray-900 ">
                          {roomData?.response?.guestInfo.phone}
                        </span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium ">
                          Days of Stay
                        </span>
                        <span className="text-gray-900 ">
                          {roomData?.response?.guestInfo.daysOfStay}
                        </span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium ">
                          Check-in Date
                        </span>
                        <span className="text-gray-900 ">
                          {formatMyanmarDateTime(
                            roomData?.response?.guestInfo.checkInTime
                          )}
                        </span>
                      </div>

                      <div className="flex justify-between py-2">
                        <span className="text-gray-700 font-medium ">
                          no of Guests
                        </span>
                        <span className="text-gray-900 ">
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
            {authData.response.role === "ADMIN" && (
            <div>
            <div className="px-6">
              <h2 className="text-base   text-red-600 border-l-4 border-red-400 pl-2 mb-8 ">
                Change Room Status
              </h2>
            </div>
            <div className="flex  px-6 gap-10 pb-6">
              <button onClick={()=>setOpen(true)} className="bg-regal-pink text-white px-3 py-1 rounded-lg">
                Change Price
                    </button>
                    <div className="flex gap-4">
                    {open && <ChangePricePopup setOpen={setOpen} />}
                    <select name="" id=""
                      defaultValue={roomData?.response?.currentStatus}
                      onChange={(e) => setStatus(e.target.value)} className="border rounded-md border-red-800">
                      <option value="AVAILABLE" className="">AVAILABLE</option>
                      <option value="IN_SERVICE" className="">INSERVICE</option>
                      <option value="STAYING_IN_SERVICE" className="">MAKEUP</option>
                    </select>
                   <button
                  
                  className= "text-white bg-[#ffb31a] px-3 py-1 rounded-lg"
                    onClick={handleRoomChangePopup}
                    >Change Room Status</button>
                    {changePopup.isOpen && (
                        <ChangeRoomPopup currentStatus={roomData?.response?.currentStatus} futureStatus={status ? status : roomData?.response?.currentStatus} close={ handleStatusCancel} />
                      )}
                      </div>
              {/*{(roomData?.response?.currentStatus === "AVAILABLE" ||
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
              )}*/}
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
