import React, { useState } from "react";
import { FaRegCalendarAlt, FaSearch } from "react-icons/fa";
import ReservationRecordTable from "./ReservationRecordTable";
import { useReservationRecord } from "../hooks/useReservationRecord";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
const ReservationRecordList = () => {
  const { control } = useReservationRecord();
  return (
    <div className="flex justify-between items-start mt-6 px-5 pt-6 w-full">
      {/* Tabs */}
      <div className="flex gap-0">
        <button
          className={`px-4 py-1.5 text-md font-medium transition-all rounded-lg  font-serif bg-[#C51114BD] text-white shadow-xl`}
        >
          Records Reservation
        </button>
      </div>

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
        </div>
      </div>
    </div>
  );
};

export default ReservationRecordList;
