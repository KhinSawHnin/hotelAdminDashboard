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
        <h2 className="font-semibold  text-[#C51114BD] text-xl">
          Reservation Records
        </h2>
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
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            {/* Start Date */}
            <div className="relative w-full sm:w-40 md:w-48">
              <Controller
                name="startDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="Start Date"
                    selected={field.value}
                    onChange={field.onChange}
                    dateFormat="MM/dd/yyyy"
                    className="w-full rounded-lg border p-2 pr-10 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>

            {/* End Date */}
            <div className="relative w-full sm:w-40 md:w-48">
              <Controller
                name="endDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    placeholderText="End Date"
                    selected={field.value}
                    onChange={field.onChange}
                    dateFormat="MM/dd/yyyy"
                    className="w-full rounded-lg border p-2 pr-10 shadow-sm focus:ring-2 focus:ring-red-300"
                  />
                )}
              />
              <FaRegCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationRecordList;
