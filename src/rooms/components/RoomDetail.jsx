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
const RoomDetail = () => {
  const [status, setStatus] = useState("");

  // const [moveRoomChoice, setMoveRoomChoice] = useState("no");
  const [showModal, setShowModal] = useState(false);

  const handleStatusChange = () => {
    if (!status) return;
    alert(`Room status changed to: ${status}`);
  };

  const { control } = useForm();
  const {
    roomData,
    loading,
    error
  } =useRoomDetailData();
  console.log("room detail data",roomData)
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
        {loading? <div className="flex justify-center"><ImSpinner3 className="size-12"/></div>:(

       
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
                    <span className="text-gray-700 font-medium font-serif">Room Type</span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.roomType}</span>
                  </div>

                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">Base Price</span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.basePrice} MMK</span>
                  </div>
                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">AddOn Price</span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.addOnPrice} MMK</span>
                  </div>

                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">
                      Available Person
                    </span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.capacity} nos</span>
                  </div>

                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">
                      Current Status
                    </span>
                    <span className={`font-medium font-serif ${roomData?.response?.currentStatus === "AVAILABLE"
                              ? "text-green-500"
                              : roomData?.response?.currentStatus === "NORMAL_STAY"
                              ? "text-sky-500"
                              : roomData?.response?.currentStatus === "LONG_STAY"
                              ? "text-yellow-500"
                              :roomData?.response?.currentStatus === "IN_SERVICE"
                              ? "text-pink-500"
                              : "text-gray-400"}` } >{roomData?.response?.currentStatus}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Guest Information */}
            <div className="w-1/2 px-6">
              <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-8">
                Guest Information
              </h2>
              {roomData?.response?.guestInfo === null ? <div className="text-gray-500 flex font-serif justify-center pt-5 text-xl">No Guest Info</div> :(
              <div>
                <div className="space-y-4">
                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">Name</span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.guestInfo.guestName}</span>
                  </div>
                   <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">Phone No</span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.guestInfo.guestPhone}</span>
                  </div>
                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">Days of Stay</span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.guestInfo.daysOfStay}</span>
                  </div>

                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">
                      Check-in Date
                    </span>
                    <span className="text-gray-900 font-serif">{formatCreatedAt(roomData?.response?.guestInfo.checkInTime)}</span>
                  </div>

                  <div className="flex justify-between py-2">
                     <span className="text-gray-700 font-medium font-serif">
                      no of Guests
                    </span>
                    <span className="text-gray-900 font-serif">{roomData?.response?.guestInfo.noOfGuests} nos</span>
                  </div>
                </div>
              </div>
              )}
            </div>
          </div>

          {/* Divider Line */}
          <hr className="m-6 border-gray-300" />

          {/* Change Room Status */}
          <div className="px-6">
            <h2 className="text-base font-serif  text-red-600 border-l-4 border-red-400 pl-2 mb-8 ">
              Change Room Status
            </h2>
          </div>
          <div className="flex font-serif px-6 gap-4 pb-6">
            <button className="bg-regal-pink text-white px-3 py-1 rounded-lg">Change Price</button>
            <button className="bg-red-500 text-white px-3 py-1 rounded-lg"> Change Status</button>
          </div>
          {/* <div className="flex items-center gap-6 px-6  ">
            <span className="text-gray-700 font-medium font-serif">Choose Status</span>

            <div className="relative  ">
              <select
                className="appearance-none bg-white border border-gray-300 rounded px-4 py-2 pr-8 text-gray-500 focus:outline-none focus:border-gray-400 w-[180px] font-serif"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>Select Status</option>
                <option>Available</option>
                <option>Occupied</option>
                <option>Reserved</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <MdOutlineArrowDropDown className="size-6" />
              </div>
            </div>
          </div> */}
          {/*<div className="flex flex-col px-6 py-4 gap-4">
            {/* Question */}
           {/*} <div className="flex items-center gap-6">
               <span className="text-gray-700 font-medium font-serif">
                Do you want to move to another room?
              </span>

              {/* Yes */}
             {/*} <label className="flex items-center gap-2 font-serif">
                <input
                  type="radio"
                  name="moveRoom"
                  value="yes"
                  checked={moveRoomChoice === "yes"}
                  onChange={(e) => {
                    setMoveRoomChoice(e.target.value);
                    // setShowModal(true);
                  }}
                  className="accent-red-700 w-4 h-4"
                />
                <span className="text-gray-800">Yes</span>
              </label>

              {/* No */}
              {/*<label className="flex items-center gap-2 font-serif">
                <input
                  type="radio"
                  name="moveRoom"
                  value="no"
                  checked={moveRoomChoice === "no"}
                  onChange={(e) => {
                    setMoveRoomChoice(e.target.value);
                    // setShowModal(false);
                  }}
                  className="accent-red-700 w-4 h-4"
                />
                <span className="text-gray-800">No</span>
              </label>
            </div>

            {/* Modal Popup */}
            {/*{showModal && (
              <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40  ">
                <div className="bg-white rounded-xl shadow-2xl w-[90%] max-w-md p-6 relative h-[500px] mt-6 flex flex-col justify-between items">
                  {/* Header */}
                  {/*<div className="flex justify-between items-center mb-8">
                    <h3 className="text-[#C51114] font-base text-lg font-serif ">
                      Change Room
                    </h3>
                    <BiX
                      className="size-6 cursor-pointer text-red-700 hover:text-red-900"
                      onClick={() => {
                        setShowModal(false);
                        setMoveRoomChoice("no");
                      }}
                    />
                  </div>

                  {/* Current Room */}
                  {/*<div className="mb-8 flex justify-between items-center">
                    <label className=" text-sm font-medium text-gray-700 mb-1 font-serif">
                      Current Room
                    </label>
                    <select className="w-[160px] border rounded-md px-3 py-2 text-gray-700 focus:ring-red-700 focus:border-red-700">
                      <option>1</option>
                      <option>2</option>
                    </select>
                  </div>

                  {/* Desire Room */}
                  {/*<div className="mb-8 flex justify-between items-center">
                  <label className=" text-sm font-medium text-gray-700 mb-1 font-serif">

                      Desire Room
                    </label>
                    <select className="w-[160px] border rounded-md px-3 py-2 text-gray-700 focus:ring-red-700 focus:border-red-700 font-serif">
                      <option>Select Room</option>
                      <option>MR-02</option>
                      <option>MR-03</option>
                    </select>
                  </div>

                  {/* Check in Date */}
                  {/*<div className="mb-8 flex justify-between items-center">
                    <label className=" text-sm font-medium text-gray-700 mb-1  font-serif">
                      Check in Date
                    </label>
                    <div className="relative ">
                      <Controller
                        name="dob"
                        control={control}
                        render={({ field }) => (
                          <DatePicker
                            placeholderText="Select Date"
                            selected={field.value}
                            onChange={(date) => field.onChange(date)}
                            dateFormat="MM/dd/yyyy"
                            // className=" border lg:w-w-[160px] md:w-[180px] w-[200px] xl:w-w-[160px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                            className="w-[160px] border rounded-md px-3 py-2 text-gray-700 focus:ring-red-700 focus:border-red-700"
                          />
                        )}
                      />
                      {/* Calendar Icon */}
                      {/*<FaRegCalendarAlt className="absolute right-1 md:right-1 xl:right-1 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
                    </div>
                  </div>

                  {/* Check out Date */}
                  {/*<div className="mb-8 flex justify-between items-center">
                                      <label className=" text-sm font-medium text-gray-700 mb-1 font-serif">

                      Check out Date
                    </label>
                    <div className="relative ">
                      <Controller
                        name="dob"
                        control={control}
                        render={({ field }) => (
                          <DatePicker
                            placeholderText="Select Date"
                            selected={field.value}
                            onChange={(date) => field.onChange(date)}
                            dateFormat="MM/dd/yyyy"
                            // className=" border lg:w-w-[160px] md:w-[180px] w-[200px] xl:w-w-[160px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                            className="w-[160px] border rounded-md px-3 py-2 text-gray-700 focus:ring-red-700 focus:border-red-700"
                          />
                        )}
                      />
                      {/* Calendar Icon */}
                     {/*} <FaRegCalendarAlt className="absolute right-1 md:right-1 xl:right-1 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
                    </div>
                  </div>

                  {/* Action Button */}

                 {/*} <div className="w-full flex justify-end ">
                    <button
                      className={` w-[100px] border rounded-md px-3 py-2 text-gray-700 focus:ring-red-700 focus:border-red-500  bg-[#C39596] mr-14 font-serif`}
                    >
                      Change
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            className={`w-fit px-6 py-3 text-sm rounded-md text-white font-semibold shadow ml-40 font-serif ${
              status === "" || moveRoomChoice !== "yes"
                ? "bg-[#C39596]   cursor-not-allowed"
                : "bg-[#9D5051] opacity-90 hover:bg-red-700 cursor-pointer"
            }`}
            onClick={() => {
              if (status !== "" && moveRoomChoice === "yes") {
                setShowModal(true);
              }
            }}
          >
            Change
          </button>*/}
        </div>
         )
        }
      </div>
      
    </>
  );
};

export default RoomDetail;
