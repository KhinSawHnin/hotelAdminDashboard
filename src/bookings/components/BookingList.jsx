import React from "react";
import { useState } from "react";
import { FaRegCalendarAlt, FaSearch } from "react-icons/fa";
import ReservationListTable from "./ReservationListTable";
import { Controller, useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import NewCreateReservation from "./NewCreateReservation";
import { useReservationList } from "../hooks/useReservationList";


const BookingList = () => {

  const [activeTab, setActiveTab] = useState("reservation");
   const{control}=useReservationList();

  return (
    <div className="p-6 mt-6 w-full">
      <div className="flex justify-between items-start mb-6 w-full">
        {/* Tabs */}
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab("reservation")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif ${
              activeTab === "reservation"
                ? "bg-[#C51114BD] text-white shadow-xl"
                : "bg-white text-[#b33e3e] shadow-md "
            }`}
          >
            Reservation List
          </button>
          <button
            onClick={() => setActiveTab("make")}
            className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif ${
              activeTab === "make"
                ? "bg-[#C51114BD] text-white shadow-xl "
                : "bg-white text-[#b33e3e]  shadow-md"
            }`}
          >
             Reservation Register 
          </button>
        </div>
        {activeTab === "reservation"  && (
          <div className="flex justify-between items-start mb-4">
            <div /> {/* Placeholder for left side */}
            <div className="flex flex-col items-end gap-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search. . ."
                  className="border-b w-[200px] px-3 py-1 focus:outline-none text-[#C51114BD] placeholder:text-[#C51114BD]"
                />
                <FaSearch className="absolute right-2 top-2 text-[#C51114BD] text-sm" />
              </div>
             <div>
            <div className="flex gap-4">

              <div className="flex gap-5">
            <div className="relative w-28 ">
              <Controller
                name="dob"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select Date"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    dateFormat="MM/dd/yyyy"
                  className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[120px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              {/* Calendar Icon */}
              <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
             <div className="relative w-28 ">
              <Controller
                name="dob"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Select Date"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    dateFormat="MM/dd/yyyy"
                  className=" border lg:w-[210px] md:w-[180px] w-[200px] xl:w-[120px] rounded-lg p-2 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              {/* Calendar Icon */}
              <FaRegCalendarAlt className="absolute right-0 md:right-3 xl:right-0 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
             </div>
              <select className="w-[100px]  rounded-md px-3 py-2 text-white focus:ring-red-700 focus:border-red-700 font-serif bg-[#C51114BD] ">
                 <option className="bg-gray-300 text-black">Daily</option>
                  <option className="bg-gray-300 text-black">Weekly</option>
                  <option className="bg-gray-300 text-black">Yearly</option>
              </select>
            </div>

             </div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="py-4">
        {activeTab === "reservation" && <ReservationListTable />}

        {activeTab === "make" && <NewCreateReservation setActiveTab={setActiveTab}/>}
      </div>
    </div>
  );
};

export default BookingList;
