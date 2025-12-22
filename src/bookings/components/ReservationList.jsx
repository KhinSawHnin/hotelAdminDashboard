import React from "react";
import { useState } from "react";
import { FaRegCalendarAlt, FaSearch } from "react-icons/fa";
import ReservationListTable from "./ReservationListTable";
import { Controller, useForm } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useReservationList } from "../hooks/useReservationList";
import { Link } from "react-router-dom";
const ReservationList = () => {
  const { control } = useReservationList();
  const authData = JSON.parse(localStorage.getItem("authData") || "{}");
  return (
    <div className="flex justify-between items-start mt-6 px-5 pt-6 w-full">
      {/* Tabs */}
      <div className="flex gap-0">
        <Link
          to={"/dashboard/reservation"}
          className={`px-4 py-1.5 text-md font-medium transition-all rounded-s-lg shadow font-serif ${
            location.pathname === "/dashboard/reservation"
              ? "bg-[#C51114BD] text-white shadow-xl"
              : "bg-white text-[#b33e3e] shadow-md "
          }`}
        >
          Reservation List
        </Link>

        <Link
          to={
            authData.response?.role !== "STAFF"
              ? "/dashboard/reservation_register"
              : "#"
          }
          className={`px-4 py-1.5 text-md font-medium transition-all rounded-e-lg shadow font-serif ${
            location.pathname === "/dashboard/reservation_register"
              ? "bg-[#C51114BD] text-white shadow-xl "
              : "bg-white text-[#b33e3e]  shadow-md"
          }`}
        >
          Reservation Register
        </Link>
      </div>
      {location.pathname === "/dashboard/reservation" && (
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
                {/* <select className="w-[100px]  rounded-md px-3 py-2 text-white focus:ring-red-700 focus:border-red-700 font-serif bg-[#C51114BD] ">
                 <option className="bg-gray-300 text-black">Daily</option>
                  <option className="bg-gray-300 text-black">Weekly</option>
                  <option className="bg-gray-300 text-black">Yearly</option>
              </select> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReservationList;
